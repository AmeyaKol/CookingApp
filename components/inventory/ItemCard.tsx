'use client';

import React, { useState } from 'react';
import QuickQuantityEdit from './QuickQuantityEdit';

interface ItemCardProps {
  item: {
    _id: string;
    name: string;
    category: string;
    status?: string;
    quantity?: string;
    notes?: string;
  };
  type: 'supplementary' | 'main';
  onEdit: (item: any) => void;
  onDelete: (id: string) => void;
  onUpdateQuantity?: (id: string, quantity: string) => void;
}

export default function ItemCard({
  item,
  type,
  onEdit,
  onDelete,
  onUpdateQuantity,
}: ItemCardProps) {
  const [isEditingQuantity, setIsEditingQuantity] = useState(false);

  // Check if item is unavailable (quantity is "0" or empty/missing)
  const isUnavailable = type === 'main' && (!item.quantity || item.quantity.trim() === '0');

  const handleQuantitySave = (newQuantity: string) => {
    if (onUpdateQuantity) {
      onUpdateQuantity(item._id, newQuantity);
    }
    setIsEditingQuantity(false);
  };

  return (
    <div className={`rounded-lg shadow-sm border p-4 ${
      isUnavailable 
        ? 'bg-red-50 border-red-200' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className={`font-medium ${isUnavailable ? 'text-red-900' : 'text-gray-900'}`}>
              {item.name}
            </h3>
            {isUnavailable && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-red-100 text-red-800">
                Out of stock
              </span>
            )}
          </div>
          <p className={`text-sm mt-1 capitalize ${isUnavailable ? 'text-red-700' : 'text-gray-500'}`}>
            {item.category}
          </p>
          
          {type === 'main' && !isEditingQuantity && (
            <div className="mt-2">
              <span className={`text-sm font-medium ${isUnavailable ? 'text-red-800' : 'text-gray-700'}`}>
                Quantity: {item.quantity || 'Not set'}
              </span>
            </div>
          )}

          {isEditingQuantity && (
            <QuickQuantityEdit
              currentQuantity={item.quantity || ''}
              onSave={handleQuantitySave}
              onCancel={() => setIsEditingQuantity(false)}
            />
          )}
          
          {item.notes && (
            <p className={`text-sm mt-1 italic ${isUnavailable ? 'text-red-700' : 'text-gray-600'}`}>
              {item.notes}
            </p>
          )}
        </div>
        
        <div className="flex gap-2 ml-4">
          {type === 'main' && onUpdateQuantity && !isEditingQuantity && (
            <button
              onClick={() => setIsEditingQuantity(true)}
              className="p-2 text-[#6200ee] hover:bg-purple-50 rounded-lg"
              title="Quick edit quantity"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </button>
          )}
          <button
            onClick={() => onEdit(item)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            title="Edit"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(item._id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
            title="Delete"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
