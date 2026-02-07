'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [recipeId, setRecipeId] = useState<string>('');
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());

  useEffect(() => {
    params.then(({ id }) => {
      setRecipeId(id);
      fetchRecipe(id);
    });
  }, []);

  const fetchRecipe = async (id: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/recipes/${id}`);
      const data = await response.json();
      if (data.success) {
        setRecipe(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch recipe:', error);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this recipe?')) return;

    try {
      const response = await fetch(`/api/recipes/${recipeId}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.success) {
        router.push('/recipes');
      }
    } catch (error) {
      console.error('Failed to delete recipe:', error);
      alert('Failed to delete recipe');
    }
  };

  const handleMarkAsMade = async () => {
    try {
      const response = await fetch(`/api/recipes/${recipeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lastMadeAt: new Date() }),
      });
      const data = await response.json();
      if (data.success) {
        alert('Marked as made!');
        fetchRecipe(recipeId);
      }
    } catch (error) {
      console.error('Failed to update recipe:', error);
    }
  };

  const toggleIngredient = (index: number) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Recipe not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-900 flex-1 line-clamp-1">
            {recipe.name}
          </h1>
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 max-w-3xl mx-auto">
        {/* Time Info */}
        <div className="bg-white rounded-lg p-4 flex justify-around border border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6200ee]">{recipe.prepTime}</div>
            <div className="text-sm text-gray-600">Prep (min)</div>
          </div>
          <div className="border-l border-gray-200"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6200ee]">{recipe.cookTime}</div>
            <div className="text-sm text-gray-600">Cook (min)</div>
          </div>
          <div className="border-l border-gray-200"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6200ee]">
              {recipe.prepTime + recipe.cookTime}
            </div>
            <div className="text-sm text-gray-600">Total (min)</div>
          </div>
        </div>

        {/* Missing Items Warning */}
        {recipe.missingItems && recipe.missingItems.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-yellow-900 mb-2">
              Missing Items:
            </h3>
            <ul className="text-sm text-yellow-800 space-y-1">
              {recipe.missingItems.map((item: string, index: number) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Ingredients */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Ingredients</h2>
          <div className="space-y-3">
            {recipe.ingredients.map((ingredient: any, index: number) => (
              <label
                key={index}
                className="flex items-start gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
              >
                <input
                  type="checkbox"
                  checked={checkedIngredients.has(index)}
                  onChange={() => toggleIngredient(index)}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-[#6200ee] focus:ring-[#6200ee]"
                />
                <span
                  className={`flex-1 ${
                    checkedIngredients.has(index)
                      ? 'line-through text-gray-400'
                      : 'text-gray-700'
                  }`}
                >
                  <span className="font-medium">{ingredient.quantity}</span>{' '}
                  {ingredient.item}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Instructions</h2>
          <ol className="space-y-4">
            {recipe.instructions.map((instruction: string, index: number) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-[#6200ee] text-white rounded-full flex items-center justify-center font-medium">
                  {index + 1}
                </span>
                <span className="flex-1 text-gray-700 pt-1">{instruction}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Notes */}
        {recipe.notes && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Notes</h3>
            <p className="text-sm text-blue-800">{recipe.notes}</p>
          </div>
        )}

        {/* Last Made */}
        {recipe.lastMadeAt && (
          <div className="text-center text-sm text-gray-600">
            Last made: {new Date(recipe.lastMadeAt).toLocaleDateString()}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={handleMarkAsMade} className="w-full">
            Mark as Made
          </Button>
        </div>
      </div>
    </div>
  );
}
