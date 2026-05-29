import { useBoardStore } from '../src/state/boardStore'
import { initialBoard } from '../src/data/dummyData'

describe('boardStore moveCard', () => {
  beforeEach(() => {
    useBoardStore.setState({ columns: initialBoard })
  })

  it('permits same-column card moves and preserves the card after move', () => {
    const before = useBoardStore.getState().columns.find((c) => c.id === 'col-2')
    expect(before).toBeDefined()
    expect(before?.cards[0]?.id).toBe('c2')

    useBoardStore.getState().moveCard('col-2', 'col-2', 'c2')

    const after = useBoardStore.getState().columns.find((c) => c.id === 'col-2')
    expect(after).toBeDefined()
    expect(after?.cards).toHaveLength(1)
    expect(after?.cards[0].id).toBe('c2')
  })
})
