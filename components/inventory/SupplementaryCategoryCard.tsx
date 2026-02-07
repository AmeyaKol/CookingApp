'use client';

import React from 'react';

interface SupplementaryCategoryCardProps {
  category: {
    _id: string;
    category: string;
    items: string;
  };
  onEdit: () => void;
}

export default function SupplementaryCategoryCard({
  category,
  onEdit,
}: SupplementaryCategoryCardProps) {
  const getCategoryLabel = (cat: string) => {
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  const itemsList = category.items
    ? category.items.split(',').map(item => item.trim()).filter(item => item)
    : [];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">
            {getCategoryLabel(category.category)}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {itemsList.length} {itemsList.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        
        <button
          onClick={onEdit}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          title="Edit"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>

      {itemsList.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {itemsList.map((item, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-purple-50 border border-purple-200 rounded text-sm text-purple-800"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-400 italic">No items added yet. Tap edit to add.</p>
      )}
    </div>
  );
}
