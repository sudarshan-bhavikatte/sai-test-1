import { useState } from 'react'
import { PageHeader } from '../components/PageHeader.tsx'
import { countLabel } from '../lib/count.ts'

export function Home() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <PageHeader title="Your app starts here" subtitle="Edit src/routes/Home.tsx to begin." />
      <button type="button" className="button" onClick={() => setCount((c) => c + 1)}>
        {countLabel(count)}
      </button>
    </main>
  )
}
