'use client';

import React, { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  type: 'supplementary' | 'main';
  editItem?: any;
}

export default function AddItemModal({
  isOpen,
  onClose,
  onSubmit,
  type,
  editItem,
}: AddItemModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    notes: '',
  });

  useEffect(() => {
    if (editItem) {
      setFormData({
        name: editItem.name || '',
        category: editItem.category || '',
        quantity: editItem.quantity || '',
        notes: editItem.notes || '',
      });
    } else {
      setFormData({
        name: '',
        category: '',
        quantity: '',
        notes: '',
      });
    }
  }, [editItem, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const supplementaryCategories = ['spices', 'sauces', 'oils', 'condiments', 'baking', 'other'];
  const mainCategories = ['protein', 'grain', 'vegetable', 'dairy', 'fruit', 'other'];
  const categories = type === 'supplementary' ? supplementaryCategories : mainCategories;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editItem ? `Edit ${type} Item` : `Add ${type} Item`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          placeholder="Enter item name"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6200ee] focus:border-transparent outline-none"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {type === 'main' && (
          <Input
            label="Quantity"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            placeholder="e.g., 500g, 2 pieces (use 0 if out of stock)"
          />
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes (optional)
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Add any notes..."
            rows={3}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6200ee] focus:border-transparent outline-none resize-none"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" className="flex-1">
            {editItem ? 'Update' : 'Add'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
