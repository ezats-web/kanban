'use client';

import { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Plus, X, Check } from 'lucide-react';
import { Column as ColumnType, useBoardStore } from '@/store/boardStore';
import Card from './Card';

interface ColumnProps {
  column: ColumnType;
}

export default function Column({ column }: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');
  const [editTitleValue, setEditTitleValue] = useState(column.title);

  const addCard = useBoardStore((state) => state.addCard);
  const renameColumn = useBoardStore((state) => state.renameColumn);

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      addCard(column.id, newCardTitle.trim(), newCardDetails.trim());
      setNewCardTitle('');
      setNewCardDetails('');
      setIsAdding(false);
    }
  };

  const handleRenameColumn = () => {
    if (editTitleValue.trim() && editTitleValue !== column.title) {
      renameColumn(column.id, editTitleValue.trim());
    } else {
      setEditTitleValue(column.title);
    }
    setIsEditingTitle(false);
  };

  return (
    <div className="flex flex-col bg-gray-50 rounded-xl w-80 min-w-[320px] max-h-full">
      {/* Column Header */}
      <div className="p-4 flex justify-between items-center border-b border-gray-200">
        {isEditingTitle ? (
          <div className="flex items-center w-full gap-2">
            <input
              type="text"
              value={editTitleValue}
              onChange={(e) => setEditTitleValue(e.target.value)}
              className="flex-1 px-2 py-1 text-sm font-bold text-dark-navy border rounded focus:outline-none focus:ring-2 focus:ring-blue-primary"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRenameColumn();
                if (e.key === 'Escape') {
                  setEditTitleValue(column.title);
                  setIsEditingTitle(false);
                }
              }}
              onBlur={handleRenameColumn}
            />
          </div>
        ) : (
          <h3
            className="font-bold text-dark-navy cursor-pointer hover:text-blue-primary transition-colors flex-1"
            onClick={() => setIsEditingTitle(true)}
            title="Click to rename"
          >
            {column.title} <span className="text-gray-400 text-sm font-normal ml-2">{column.cards.length}</span>
          </h3>
        )}
      </div>

      {/* Droppable Area for Cards */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 p-3 overflow-y-auto min-h-[150px] transition-colors ${
              snapshot.isDraggingOver ? 'bg-blue-50/50' : ''
            }`}
          >
            {column.cards.map((card, index) => (
              <Card key={card.id} card={card} index={index} columnId={column.id} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Add Card Footer */}
      <div className="p-3 border-t border-gray-200">
        {isAdding ? (
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
            <input
              type="text"
              placeholder="Card title"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              className="w-full mb-2 px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-blue-primary"
              autoFocus
            />
            <textarea
              placeholder="Details (optional)"
              value={newCardDetails}
              onChange={(e) => setNewCardDetails(e.target.value)}
              className="w-full mb-3 px-2 py-1 text-xs border rounded focus:outline-none focus:ring-2 focus:ring-blue-primary resize-none"
              rows={2}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsAdding(false)}
                className="p-1 text-gray-500 hover:bg-gray-100 rounded"
              >
                <X size={16} />
              </button>
              <button
                onClick={handleAddCard}
                disabled={!newCardTitle.trim()}
                className="flex items-center gap-1 px-3 py-1 bg-purple-secondary text-white text-sm rounded hover:bg-opacity-90 disabled:opacity-50"
              >
                <Check size={16} /> Add
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 w-full p-2 text-sm text-gray-text hover:bg-gray-200 hover:text-dark-navy rounded transition-colors"
          >
            <Plus size={16} /> Add a card
          </button>
        )}
      </div>
    </div>
  );
}
