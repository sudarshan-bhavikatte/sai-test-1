/** countLabel is the counter button's text: "Clicked 1 time", "Clicked 2 times". */
export function countLabel(count: number): string {
  return `Clicked ${count} ${count === 1 ? 'time' : 'times'}`
}
