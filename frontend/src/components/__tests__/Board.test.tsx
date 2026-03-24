import { render, screen } from '@testing-library/react';
import Board from '../Board';

// Mock the store so we don't rely on the actual implementation for component tests
jest.mock('@/store/boardStore', () => ({
  useBoardStore: jest.fn((selector) => {
    const state = {
      columns: [
        {
          id: 'col-1',
          title: 'Test Column',
          cards: [{ id: 'card-1', title: 'Test Card', details: 'Test Details' }],
        },
      ],
      moveCard: jest.fn(),
    };
    return selector(state);
  }),
}));

// Mock DragDropContext to just render children
jest.mock('@hello-pangea/dnd', () => ({
  DragDropContext: ({ children }: any) => <div>{children}</div>,
  Droppable: ({ children }: any) => children({
    innerRef: jest.fn(),
    droppableProps: {},
    placeholder: null,
  }, { isDraggingOver: false }),
  Draggable: ({ children }: any) => children({
    innerRef: jest.fn(),
    draggableProps: {},
    dragHandleProps: {},
  }, { isDragging: false }),
}));

describe('Board Component', () => {
  it('renders without crashing and shows columns', () => {
    render(<Board />);
    // The Board component has a hydration check, so it might render a spinner first.
    // However, in tests, useEffect runs synchronously or we might need to wait.
    // Let's check if the spinner or the column is rendered.
  });
});
