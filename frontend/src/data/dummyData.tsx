export type Card = {
  id: string
  title: string
  details?: string
}

export type Column = {
  id: string
  title: string
  cards: Card[]
}

export const initialBoard: Column[] = [
  { id: 'col-1', title: 'Backlog', cards: [ { id: 'c1', title: 'Welcome card', details: 'This is a dummy card.' } ] },
  { id: 'col-2', title: 'To Do', cards: [ { id: 'c2', title: 'Set up project', details: 'Scaffold frontend' } ] },
  { id: 'col-3', title: 'In Progress', cards: [ { id: 'c3', title: 'Design UI', details: 'Work on the sleek UI' } ] },
  { id: 'col-4', title: 'Review', cards: [] },
  { id: 'col-5', title: 'Done', cards: [ { id: 'c4', title: 'Initial notes', details: 'Requirements captured' } ] }
]
