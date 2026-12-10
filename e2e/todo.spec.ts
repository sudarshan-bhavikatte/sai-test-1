import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const appUrl = pathToFileURL(resolve('index.html')).href

test('add, complete, reload, and delete a task', async ({ page }) => {
  await page.goto(appUrl)
  await page.getByLabel('New task').fill('Read a book')
  await page.getByRole('button', { name: 'Add task' }).click()
  await expect(page.getByText('Read a book')).toBeVisible()
  await page.getByRole('checkbox', { name: 'Mark Read a book done' }).check()
  await expect(page.getByText('1 of 1 done')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('checkbox', { name: 'Mark Read a book not done' })).toBeChecked()
  await page.getByRole('button', { name: 'Delete Read a book' }).click()
  await expect(page.getByText('Read a book')).toHaveCount(0)
  await expect(page.getByText('A fresh start')).toBeVisible()
})

test('malformed storage does not crash the page', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('a-little-list.tasks.v1', '{bad'))
  await page.goto(appUrl)
  await expect(page.getByText(/Saved tasks could not be loaded/)).toBeVisible()
  await page.getByLabel('New task').fill('Recover')
  await page.getByRole('button', { name: 'Add task' }).click()
  await expect(page.getByText('Recover', { exact: true })).toBeVisible()
})

test('unavailable storage leaves tasks usable for the visit', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })
  })
  await page.goto(appUrl)
  await page.getByLabel('New task').fill('Temporary')
  await page.getByRole('button', { name: 'Add task' }).click()
  await expect(page.getByText(/only last for this visit/)).toBeVisible()
  await page.getByRole('checkbox', { name: 'Mark Temporary done' }).check()
  await page.getByRole('button', { name: 'Delete Temporary' }).click()
  await expect(page.getByText('A fresh start')).toBeVisible()
})
