'use client';

import React, { useState } from 'react';

interface QuickQuantityEditProps {
  currentQuantity: string;
  onSave: (quantity: string) => void;
  onCancel: () => void;
}

export default function QuickQuantityEdit({
  currentQuantity,
  onSave,
  onCancel,
}: QuickQuantityEditProps) {
  const [quantity, setQuantity] = useState(currentQuantity);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(quantity);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-2">
      <input
        type="text"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        placeholder="e.g., 500g, 2 pieces, 0"
        autoFocus
        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6200ee] focus:border-transparent outline-none"
      />
      <button
        type="submit"
        className="px-3 py-2 bg-[#6200ee] text-white text-sm rounded-lg hover:bg-[#5500cc]"
      >
        Save
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="px-3 py-2 bg-gray-200 text-gray-800 text-sm rounded-lg hover:bg-gray-300"
      >
        Cancel
      </button>
    </form>
  );
}
