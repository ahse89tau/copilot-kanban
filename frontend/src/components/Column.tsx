import React from 'react'
import Card from './Card'
import { Column as ColumnType } from '../data/dummyData'

type Props = {
  column: ColumnType
  onAdd: (title: string, details?: string) => void
  onDeleteCard: (cardId: string) => void
  onRename: (title: string) => void
  onDrop: (e: React.DragEvent) => void
}

export default function Column({ column, onAdd, onDeleteCard, onRename, onDrop }: Props) {
  const [newTitle, setNewTitle] = React.useState(column.title)
  const [editing, setEditing] = React.useState(false)
  const [newCardTitle, setNewCardTitle] = React.useState('')

  return (
    <div className="w-64 bg-gray-100 rounded p-3 mr-4" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
      <div className="mb-3">
        {editing ? (
          <div className="flex">
            <input className="border p-1 flex-1" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
            <button className="ml-2 text-sm bg-bluePrimary text-white px-2 rounded" onClick={() => { onRename(newTitle); setEditing(false) }}>
              Save
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">{column.title}</h2>
            <div>
              <button className="text-sm text-gray-600 mr-2" onClick={() => setEditing(true)}>
                Rename
              </button>
            </div>
          </div>
        )}
      </div>

      <div>
        {column.cards.map((card) => (
          <Card key={card.id} id={card.id} title={card.title} details={card.details} columnId={column.id} onDelete={onDeleteCard} />
        ))}
      </div>

      <div className="mt-3">
        <input className="border p-1 w-full mb-2" placeholder="New card title" value={newCardTitle} onChange={(e) => setNewCardTitle(e.target.value)} />
        <button className="w-full bg-purpleSecondary text-white px-3 py-1 rounded" onClick={() => { if (newCardTitle.trim()) { onAdd(newCardTitle.trim()); setNewCardTitle('') } }}>
          Add Card
        </button>
      </div>
    </div>
  )
}
