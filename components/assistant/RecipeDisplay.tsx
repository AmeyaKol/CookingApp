'use client';

import React from 'react';
import Button from '@/components/ui/Button';

interface RecipeDisplayProps {
  recipe: {
    title: string;
    prepTime: string;
    cookTime: string;
    ingredients: { item: string; quantity: string }[];
    instructions: string[];
    notes?: string;
    missingItems?: string[];
  };
  onSave: () => void;
}

export default function RecipeDisplay({ recipe, onSave }: RecipeDisplayProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 my-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{recipe.title}</h2>

      {/* Time Info */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Prep: {recipe.prepTime}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Cook: {recipe.cookTime}</span>
        </div>
      </div>

      {/* Missing Items Warning */}
      {recipe.missingItems && recipe.missingItems.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-yellow-900 mb-2">Missing Items:</h3>
          <ul className="text-sm text-yellow-800 space-y-1">
            {recipe.missingItems.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Ingredients */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Ingredients</h3>
        <ul className="space-y-2">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-700">
              <span className="text-[#6200ee] mt-1">•</span>
              <span>
                <span className="font-medium">{ingredient.quantity}</span> {ingredient.item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Instructions</h3>
        <ol className="space-y-3">
          {recipe.instructions.map((instruction, index) => (
            <li key={index} className="flex gap-3 text-gray-700">
              <span className="flex-shrink-0 w-6 h-6 bg-[#6200ee] text-white rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </span>
              <span className="flex-1">{instruction}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Notes */}
      {recipe.notes && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes</h3>
          <p className="text-gray-700 italic">{recipe.notes}</p>
        </div>
      )}

      {/* Save Button */}
      <Button onClick={onSave} className="w-full">
        Save Recipe
      </Button>
    </div>
  );
}
