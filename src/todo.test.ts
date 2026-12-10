import { beforeEach, describe, expect, it, vi } from 'vitest'
import html from '../index.html?raw'

const key = 'a-little-list.tasks.v1'

function loadPage() {
  const parsed = new DOMParser().parseFromString(html, 'text/html')
  document.title = parsed.title
  document.body.innerHTML = parsed.body.innerHTML
  const script = parsed.querySelector('script')?.textContent
  if (!script) throw new Error('Missing inline script')
  window.eval(script)
}

function add(text: string) {
  const input = document.querySelector<HTMLInputElement>('#task-input')!
  input.value = text
  document.querySelector<HTMLFormElement>('#task-form')!.requestSubmit()
}

describe('self-contained task page', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
    loadPage()
  })

  it('uses a consistent non-secret title and has no external runtime assets', () => {
    expect(document.title).toBe(document.querySelector('h1')?.textContent)
    expect(document.querySelector('script[src], link[rel="stylesheet"], img[src]')).toBeNull()
  })

  it('adds, completes, persists across reload and deletes a task', () => {
    add('Read a book')
    expect(document.querySelector('#tasks')?.textContent).toContain('Read a book')
    document.querySelector<HTMLInputElement>('.task-check')!.click()
    expect(document.querySelector('#count')?.textContent).toBe('1 of 1 done')
    loadPage()
    expect(document.querySelector<HTMLInputElement>('.task-check')?.checked).toBe(true)
    expect(document.querySelector('#tasks')?.textContent).toContain('Read a book')
    document.querySelector<HTMLButtonElement>('.delete')!.click()
    expect(document.querySelector('#tasks')?.children).toHaveLength(0)
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual([])
  })

  it('handles malformed or invalid stored data and can recover', () => {
    for (const value of ['not json', '{}', '[{"id":1}]']) {
      localStorage.setItem(key, value)
      expect(() => loadPage()).not.toThrow()
      expect(document.querySelector('#storage-message')?.textContent).toContain('could not be loaded')
      add('Recovery')
      expect(document.querySelector('#tasks')?.textContent).toContain('Recovery')
    }
  })

  it('keeps the page usable when storage is unavailable', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('blocked') },
      setItem: () => { throw new Error('blocked') },
    })
    expect(() => loadPage()).not.toThrow()
    add('<img src=x onerror=alert(1)>')
    expect(document.querySelector('#tasks')?.textContent).toContain('<img src=x onerror=alert(1)>')
    expect(document.querySelector('#tasks img')).toBeNull()
    expect(document.querySelector('#storage-message')?.textContent).toContain('only last for this visit')
    document.querySelector<HTMLInputElement>('.task-check')!.click()
    document.querySelector<HTMLButtonElement>('.delete')!.click()
    expect(document.querySelector('#tasks')?.children).toHaveLength(0)
  })
})
