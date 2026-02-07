'use client';

import React, { useState, useEffect } from 'react';
import ItemCard from '@/components/inventory/ItemCard';
import AddItemModal from '@/components/inventory/AddItemModal';
import EditSupplementaryModal from '@/components/inventory/EditSupplementaryModal';
import SupplementaryCategoryCard from '@/components/inventory/SupplementaryCategoryCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function InventoryPage() {
  const [activeTab, setActiveTab] = useState<'supplementary' | 'main'>('supplementary');
  const [supplementaryCategories, setSupplementaryCategories] = useState<any[]>([]);
  const [mainItems, setMainItems] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      if (activeTab === 'supplementary') {
        const response = await fetch('/api/inventory/supplementary');
        const data = await response.json();
        if (data.success) {
          setSupplementaryCategories(data.data);
        }
      } else {
        const response = await fetch('/api/inventory/mains');
        const data = await response.json();
        if (data.success) {
          setMainItems(data.data);
        }
      }
    } catch (error) {
      console.error('Failed to fetch items:', error);
    }
    setLoading(false);
  };

  const handleUpdateSupplementary = async (formData: any) => {
    try {
      await fetch(`/api/inventory/supplementary/${editingCategory._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      fetchItems();
      setEditingCategory(null);
    } catch (error) {
      console.error('Failed to update category:', error);
    }
  };

  const handleAddMainItem = async (formData: any) => {
    try {
      if (editingItem) {
        // Update existing item
        await fetch(`/api/inventory/mains/${editingItem._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } else {
        // Create new item
        await fetch('/api/inventory/mains', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      }

      fetchItems();
      setEditingItem(null);
    } catch (error) {
      console.error('Failed to save item:', error);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await fetch(`/api/inventory/mains/${id}`, { method: 'DELETE' });
      fetchItems();
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  const handleUpdateQuantity = async (id: string, quantity: string) => {
    try {
      await fetch(`/api/inventory/mains/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      fetchItems();
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const handleEditItem = (item: any) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const filteredMainItems = mainItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group main items by category
  const groupedMainItems = filteredMainItems.reduce((acc: any, item: any) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('supplementary')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'supplementary'
                ? 'text-[#6200ee] border-b-2 border-[#6200ee]'
                : 'text-gray-500'
            }`}
          >
            Supplementary
          </button>
          <button
            onClick={() => setActiveTab('main')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'main'
                ? 'text-[#6200ee] border-b-2 border-[#6200ee]'
                : 'text-gray-500'
            }`}
          >
            Mains
          </button>
        </div>
      </div>

      {/* Supplementary Tab Content */}
      {activeTab === 'supplementary' && (
        <div className="px-4 py-4 space-y-3">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4">
                These are your constant pantry items. Tap edit to manage items in each category.
              </p>
              {supplementaryCategories.map((category) => (
                <SupplementaryCategoryCard
                  key={category._id}
                  category={category}
                  onEdit={() => setEditingCategory(category)}
                />
              ))}
            </>
          )}
        </div>
      )}

      {/* Mains Tab Content */}
      {activeTab === 'main' && (
        <>
          {/* Search */}
          <div className="px-4 py-4 bg-white">
            <Input
              type="search"
              placeholder="Search main ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Items List */}
          <div className="px-4 py-4 space-y-6">
            {loading ? (
              <div className="text-center py-8 text-gray-500">Loading...</div>
            ) : Object.keys(groupedMainItems).length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No main items found. Add your first item!
              </div>
            ) : (
              Object.keys(groupedMainItems)
                .sort()
                .map((category) => (
                  <div key={category}>
                    <h2 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                      {category}
                    </h2>
                    <div className="space-y-3">
                      {groupedMainItems[category].map((item: any) => (
                        <ItemCard
                          key={item._id}
                          item={item}
                          type="main"
                          onEdit={handleEditItem}
                          onDelete={handleDeleteItem}
                          onUpdateQuantity={handleUpdateQuantity}
                        />
                      ))}
                    </div>
                  </div>
                ))
            )}
          </div>

          {/* Floating Action Button - Only for Mains */}
          <button
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
            className="fixed bottom-20 right-4 w-14 h-14 bg-[#6200ee] text-white rounded-full shadow-lg hover:bg-[#5500cc] active:bg-[#4800aa] flex items-center justify-center z-40"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </>
      )}

      {/* Edit Supplementary Modal */}
      {editingCategory && (
        <EditSupplementaryModal
          isOpen={!!editingCategory}
          onClose={() => setEditingCategory(null)}
          onSubmit={handleUpdateSupplementary}
          category={editingCategory}
        />
      )}

      {/* Add/Edit Main Item Modal */}
      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleAddMainItem}
        type="main"
        editItem={editingItem}
      />
    </div>
  );
}
