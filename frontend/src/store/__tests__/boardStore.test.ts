import { useBoardStore } from '../boardStore';

describe('boardStore', () => {
  beforeEach(() => {
    // Reset store before each test if needed, but Zustand stores persist in memory
    // For simple testing, we can just use the initial state
  });

  it('should have initial columns', () => {
    const columns = useBoardStore.getState().columns;
    expect(columns.length).toBe(5);
    expect(columns[0].title).toBe('To Do');
  });

  it('should add a card to a column', () => {
    const colId = 'col-1';
    const initialCardsCount = useBoardStore.getState().columns[0].cards.length;
    
    useBoardStore.getState().addCard(colId, 'New Test Card', 'Test Details');
    
    const updatedCol = useBoardStore.getState().columns.find(c => c.id === colId);
    expect(updatedCol?.cards.length).toBe(initialCardsCount + 1);
    expect(updatedCol?.cards[updatedCol.cards.length - 1].title).toBe('New Test Card');
  });

  it('should delete a card from a column', () => {
    const colId = 'col-1';
    // First add a card to ensure we have one to delete
    useBoardStore.getState().addCard(colId, 'Card to delete', '');
    
    const col = useBoardStore.getState().columns.find(c => c.id === colId)!;
    const cardId = col.cards[col.cards.length - 1].id;
    const initialCount = col.cards.length;

    useBoardStore.getState().deleteCard(colId, cardId);

    const updatedCol = useBoardStore.getState().columns.find(c => c.id === colId)!;
    expect(updatedCol.cards.length).toBe(initialCount - 1);
    expect(updatedCol.cards.find(c => c.id === cardId)).toBeUndefined();
  });

  it('should rename a column', () => {
    const colId = 'col-2';
    useBoardStore.getState().renameColumn(colId, 'New Column Name');
    
    const updatedCol = useBoardStore.getState().columns.find(c => c.id === colId);
    expect(updatedCol?.title).toBe('New Column Name');
  });

  it('should move a card within the same column', () => {
    const colId = 'col-1';
    // Ensure we have at least 2 cards
    useBoardStore.getState().addCard(colId, 'Card A', '');
    useBoardStore.getState().addCard(colId, 'Card B', '');
    
    const col = useBoardStore.getState().columns.find(c => c.id === colId)!;
    const firstCardId = col.cards[0].id;
    
    useBoardStore.getState().moveCard(colId, colId, 0, 1);
    
    const updatedCol = useBoardStore.getState().columns.find(c => c.id === colId)!;
    expect(updatedCol.cards[1].id).toBe(firstCardId);
  });
});
