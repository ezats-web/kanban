import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export interface Card {
  id: string;
  title: string;
  details: string;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

interface BoardState {
  columns: Column[];
  moveCard: (sourceColId: string, destColId: string, sourceIndex: number, destIndex: number) => void;
  addCard: (colId: string, title: string, details: string) => void;
  deleteCard: (colId: string, cardId: string) => void;
  renameColumn: (colId: string, newTitle: string) => void;
}

const initialData: Column[] = [
  {
    id: 'col-1',
    title: 'To Do',
    cards: [
      { id: 'card-1', title: 'Research competitors', details: 'Look at Trello and Asana' },
      { id: 'card-2', title: 'Design UI', details: 'Create wireframes in Figma' },
    ],
  },
  {
    id: 'col-2',
    title: 'In Progress',
    cards: [
      { id: 'card-3', title: 'Setup Next.js', details: 'Initialize project with Tailwind' },
    ],
  },
  {
    id: 'col-3',
    title: 'Review',
    cards: [],
  },
  {
    id: 'col-4',
    title: 'Testing',
    cards: [
      { id: 'card-4', title: 'Write unit tests', details: 'Use Jest and RTL' },
    ],
  },
  {
    id: 'col-5',
    title: 'Done',
    cards: [
      { id: 'card-5', title: 'Project planning', details: 'Define requirements and MVP scope' },
    ],
  },
];

export const useBoardStore = create<BoardState>((set) => ({
  columns: initialData,

  moveCard: (sourceColId, destColId, sourceIndex, destIndex) =>
    set((state) => {
      const newColumns = [...state.columns];
      const sourceColIndex = newColumns.findIndex((c) => c.id === sourceColId);
      const destColIndex = newColumns.findIndex((c) => c.id === destColId);

      if (sourceColIndex === -1 || destColIndex === -1) return state;

      const sourceCol = { ...newColumns[sourceColIndex], cards: [...newColumns[sourceColIndex].cards] };
      const destCol = sourceColId === destColId ? sourceCol : { ...newColumns[destColIndex], cards: [...newColumns[destColIndex].cards] };

      const [movedCard] = sourceCol.cards.splice(sourceIndex, 1);
      destCol.cards.splice(destIndex, 0, movedCard);

      newColumns[sourceColIndex] = sourceCol;
      if (sourceColId !== destColId) {
        newColumns[destColIndex] = destCol;
      }

      return { columns: newColumns };
    }),

  addCard: (colId, title, details) =>
    set((state) => {
      const newColumns = state.columns.map((col) => {
        if (col.id === colId) {
          return {
            ...col,
            cards: [...col.cards, { id: uuidv4(), title, details }],
          };
        }
        return col;
      });
      return { columns: newColumns };
    }),

  deleteCard: (colId, cardId) =>
    set((state) => {
      const newColumns = state.columns.map((col) => {
        if (col.id === colId) {
          return {
            ...col,
            cards: col.cards.filter((card) => card.id !== cardId),
          };
        }
        return col;
      });
      return { columns: newColumns };
    }),

  renameColumn: (colId, newTitle) =>
    set((state) => {
      const newColumns = state.columns.map((col) => {
        if (col.id === colId) {
          return { ...col, title: newTitle };
        }
        return col;
      });
      return { columns: newColumns };
    }),
}));
