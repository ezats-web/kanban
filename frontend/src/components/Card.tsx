'use client';

import { Draggable } from '@hello-pangea/dnd';
import { Trash2 } from 'lucide-react';
import { Card as CardType, useBoardStore } from '@/store/boardStore';

interface CardProps {
  card: CardType;
  index: number;
  columnId: string;
}

export default function Card({ card, index, columnId }: CardProps) {
  const deleteCard = useBoardStore((state) => state.deleteCard);

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white p-4 rounded-lg shadow-sm border-l-4 border-bottle-green mb-3 group relative ${
            snapshot.isDragging ? 'shadow-lg ring-2 ring-blue-primary opacity-90' : ''
          }`}
          style={{ ...provided.draggableProps.style }}
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold text-dark-navy text-sm break-words pr-6">{card.title}</h4>
            <button
              onClick={() => deleteCard(columnId, card.id)}
              className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-3"
              aria-label="Delete card"
            >
              <Trash2 size={16} />
            </button>
          </div>
          {card.details && (
            <p className="text-xs text-gray-text mt-1 break-words">{card.details}</p>
          )}
        </div>
      )}
    </Draggable>
  );
}
