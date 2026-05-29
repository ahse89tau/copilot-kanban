import React from 'react'

type Props = {
  id: string
  title: string
  details?: string
  columnId: string
  onDelete: (cardId: string) => void
}

export default function Card({ id, title, details, onDelete, columnId }: Props) {
  return (
    <div className="card" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', `${columnId}:${id}`)}>
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{title}</div>
          {details && <div className="text-sm text-gray-500">{details}</div>}
        </div>
        <button className="text-red-500 text-sm" onClick={() => onDelete(id)} aria-label="Delete card">
          Delete
        </button>
      </div>
    </div>
  )
}
