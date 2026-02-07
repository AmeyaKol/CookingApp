'use client';

import React, { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

interface EditSupplementaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  category: any;
}

export default function EditSupplementaryModal({
  isOpen,
  onClose,
  onSubmit,
  category,
}: EditSupplementaryModalProps) {
  const [items, setItems] = useState('');

  useEffect(() => {
    if (category) {
      setItems(category.items || '');
    }
  }, [category, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ items });
    onClose();
  };

  const getCategoryLabel = (cat: string) => {
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit ${getCategoryLabel(category?.category || '')}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Items (comma-separated)
          </label>
          <textarea
            value={items}
            onChange={(e) => setItems(e.target.value)}
            placeholder="e.g., olive oil, vegetable oil, sesame oil"
            rows={6}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6200ee] focus:border-transparent outline-none resize-none"
          />
          <p className="mt-2 text-sm text-gray-500">
            Enter items separated by commas. These will be used when generating recipes.
          </p>
        </div>

        {items && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm font-medium text-blue-900 mb-2">Preview:</p>
            <div className="flex flex-wrap gap-2">
              {items.split(',').map((item, index) => {
                const trimmedItem = item.trim();
                if (!trimmedItem) return null;
                return (
                  <span
                    key={index}
                    className="px-2 py-1 bg-white border border-blue-300 rounded text-sm text-blue-800"
                  >
                    {trimmedItem}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" className="flex-1">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
