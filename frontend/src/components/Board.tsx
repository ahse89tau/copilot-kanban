import React from 'react'
import Column from './Column'
import { useBoardStore } from '../state/boardStore'

export default function Board() {
  const columns = useBoardStore((s) => s.columns)
  const addCard = useBoardStore((s) => s.addCard)
  const deleteCard = useBoardStore((s) => s.deleteCard)
  const renameColumn = useBoardStore((s) => s.renameColumn)
  const moveCard = useBoardStore((s) => s.moveCard)

  const handleDrop = (e: React.DragEvent, toColId: string) => {
    const data = e.dataTransfer.getData('text/plain')
    if (!data) return
    const [fromCol, cardId] = data.split(':')
    if (!fromCol || !cardId) return
    moveCard(fromCol, toColId, cardId)
  }

  return (
    <div className="flex items-start">
      {columns.map((col) => (
        <Column
          key={col.id}
          column={col}
          onAdd={(title) => addCard(col.id, title)}
          onDeleteCard={(cardId) => deleteCard(col.id, cardId)}
          onRename={(title) => renameColumn(col.id, title)}
          onDrop={(e) => handleDrop(e, col.id)}
        />
      ))}
    </div>
  )
}
