import dynamic from 'next/dynamic'
import Board from '../src/components/Board'

export default function Home() {
  return (
    <main className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-darkNavy mb-6">Kanban Board</h1>
        <Board />
      </div>
    </main>
  )
}
