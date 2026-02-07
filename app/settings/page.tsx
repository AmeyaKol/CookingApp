'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false);

  const handleClearData = async (type: string) => {
    const confirmMsg =
      type === 'all'
        ? 'Are you sure you want to delete ALL data? This cannot be undone!'
        : `Are you sure you want to delete all ${type}?`;

    if (!confirm(confirmMsg)) return;

    try {
      let endpoints: string[] = [];

      if (type === 'all') {
        endpoints = [
          '/api/inventory/supplementary',
          '/api/inventory/mains',
          '/api/recipes',
          '/api/qa',
        ];
      } else if (type === 'inventory') {
        endpoints = ['/api/inventory/supplementary', '/api/inventory/mains'];
      } else if (type === 'recipes') {
        endpoints = ['/api/recipes'];
      } else if (type === 'qa') {
        endpoints = ['/api/qa'];
      }

      // Note: This would require implementing DELETE all endpoints
      alert(
        'Data clearing feature requires additional API endpoints. Please use MongoDB Atlas dashboard to clear data.'
      );
    } catch (error) {
      console.error('Failed to clear data:', error);
      alert('Failed to clear data');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 max-w-2xl mx-auto">
        {/* API Configuration */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">API Configuration</h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gemini API Key
              </label>
              <div className="flex gap-2">
                <div className="flex-1 px-4 py-2.5 bg-gray-100 rounded-lg font-mono text-sm text-gray-600">
                  {showApiKey
                    ? process.env.NEXT_PUBLIC_GEMINI_API_KEY || 'Not set in environment'
                    : '••••••••••••••••••••'}
                </div>
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="px-4 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  {showApiKey ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                API key is configured via environment variables (.env.local)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                MongoDB Connection
              </label>
              <div className="px-4 py-2.5 bg-gray-100 rounded-lg text-sm text-gray-600">
                {process.env.NEXT_PUBLIC_MONGODB_STATUS || 'Configured via environment'}
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Database connection is configured via MONGODB_URI environment variable
              </p>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Data Management</h2>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex items-center justify-between py-2">
              <div>
                <div className="font-medium text-gray-900">Clear Inventory</div>
                <div className="text-sm text-gray-600">
                  Delete all inventory items (supplementary and mains)
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleClearData('inventory')}
              >
                Clear
              </Button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <div className="font-medium text-gray-900">Clear Recipes</div>
                <div className="text-sm text-gray-600">Delete all saved recipes</div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleClearData('recipes')}
              >
                Clear
              </Button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <div className="font-medium text-gray-900">Clear Q&A History</div>
                <div className="text-sm text-gray-600">
                  Delete all saved questions and answers
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleClearData('qa')}
              >
                Clear
              </Button>
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="font-medium text-red-600">Clear All Data</div>
                  <div className="text-sm text-gray-600">
                    Delete everything - this cannot be undone!
                  </div>
                </div>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleClearData('all')}
                >
                  Clear All
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">About</h2>
          </div>
          <div className="p-6 space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Version</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Framework</span>
              <span className="font-medium">Next.js 14</span>
            </div>
            <div className="flex justify-between">
              <span>Database</span>
              <span className="font-medium">MongoDB Atlas</span>
            </div>
            <div className="flex justify-between">
              <span>AI Model</span>
              <span className="font-medium">Gemini Flash</span>
            </div>
          </div>
        </div>

        {/* Help */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">Getting Started</h3>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Add your ingredients in the Inventory tab</li>
            <li>Use the Assistant to ask cooking questions or generate recipes</li>
            <li>Save recipes you like to the Recipes library</li>
            <li>Mark recipes as made to track your cooking history</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
