import { create } from 'zustand'
import { initialBoard, Column, Card } from '../data/dummyData'

type State = {
  columns: Column[]
  addCard: (columnId: string, title: string, details?: string) => void
  deleteCard: (columnId: string, cardId: string) => void
  renameColumn: (columnId: string, title: string) => void
  moveCard: (fromCol: string, toCol: string, cardId: string) => void
}

export const useBoardStore = create<State>((set) => ({
  columns: initialBoard,
  addCard: (columnId, title, details = '') =>
    set((state) => ({
      columns: state.columns.map((c) =>
        c.id === columnId
          ? { ...c, cards: [...c.cards, { id: `${Date.now()}`, title, details }] }
          : c
      )
    })),
  deleteCard: (columnId, cardId) =>
    set((state) => ({
      columns: state.columns.map((c) =>
        c.id === columnId ? { ...c, cards: c.cards.filter((cd) => cd.id !== cardId) } : c
      )
    })),
  renameColumn: (columnId, title) =>
    set((state) => ({ columns: state.columns.map((c) => (c.id === columnId ? { ...c, title } : c)) })),
  moveCard: (fromCol, toCol, cardId) =>
    set((state) => {
      const from = state.columns.find((c) => c.id === fromCol)
      const to = state.columns.find((c) => c.id === toCol)
      if (!from || !to) return { columns: state.columns }
      const card = from.cards.find((cd) => cd.id === cardId)
      if (!card) return { columns: state.columns }

      if (fromCol === toCol) {
        return {
          columns: state.columns.map((c) => {
            if (c.id !== fromCol) return c
            const filtered = c.cards.filter((cd) => cd.id !== cardId)
            return { ...c, cards: [...filtered, card] }
          })
        }
      }

      return {
        columns: state.columns.map((c) => {
          if (c.id === fromCol) {
            return { ...c, cards: c.cards.filter((cd) => cd.id !== cardId) }
          }
          if (c.id === toCol) {
            return { ...c, cards: [...c.cards, card] }
          }
          return c
        })
      }
    })
}))
