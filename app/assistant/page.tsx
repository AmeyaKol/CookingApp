'use client';

import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from '@/components/assistant/ChatMessage';
import RecipeDisplay from '@/components/assistant/RecipeDisplay';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

type Mode = 'qa' | 'recipe';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  cached?: boolean;
  recipe?: any;
}

export default function AssistantPage() {
  const [mode, setMode] = useState<Mode>('qa');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      if (mode === 'qa') {
        // Q&A Mode
        const response = await fetch('/api/gemini/ask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: input }),
        });

        const data = await response.json();
        if (data.success) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: data.data.answer,
            cached: data.data.cached,
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
          throw new Error(data.error);
        }
      } else {
        // Recipe Mode
        const response = await fetch('/api/gemini/recipe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dishName: input }),
        });

        const data = await response.json();
        if (data.success) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: `Here's a recipe for ${data.data.title}:`,
            recipe: data.data,
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
          if (data.missingMains) {
            const assistantMessage: Message = {
              role: 'assistant',
              content: `Missing required ingredients: ${data.missingMains.join(', ')}. Please add these to your inventory or try a different recipe.`,
            };
            setMessages((prev) => [...prev, assistantMessage]);
          } else {
            throw new Error(data.error);
          }
        }
      }
    } catch (error: any) {
      const errorMessage: Message = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setLoading(false);
  };

  const handleSaveRecipe = async (recipe: any) => {
    try {
      // Parse time values to numbers
      const prepTime = parseInt(recipe.prepTime.match(/\d+/)?.[0] || '0');
      const cookTime = parseInt(recipe.cookTime.match(/\d+/)?.[0] || '0');

      const response = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: recipe.title,
          ingredients: recipe.ingredients,
          instructions: recipe.instructions,
          prepTime,
          cookTime,
          notes: recipe.notes || '',
          missingItems: recipe.missingItems || [],
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert('Recipe saved successfully!');
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      alert(`Failed to save recipe: ${error.message}`);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">AI Assistant</h1>
        </div>

        {/* Mode Toggle */}
        <div className="px-4 pb-4">
          <div className="bg-gray-100 rounded-lg p-1 flex gap-1">
            <button
              onClick={() => setMode('qa')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === 'qa'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Q&A
            </button>
            <button
              onClick={() => setMode('recipe')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === 'recipe'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Recipe Generation
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-4">👋</div>
            <p className="text-lg font-medium mb-2">
              {mode === 'qa'
                ? 'Ask me anything about cooking!'
                : 'Tell me what you want to cook!'}
            </p>
            <p className="text-sm">
              {mode === 'qa'
                ? 'I\'ll help answer your cooking questions and save them for later.'
                : 'I\'ll generate a recipe based on your available ingredients.'}
            </p>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <div key={index}>
                <ChatMessage message={message} />
                {message.recipe && (
                  <RecipeDisplay
                    recipe={message.recipe}
                    onSave={() => handleSaveRecipe(message.recipe)}
                  />
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}

        {loading && (
          <div className="flex justify-start mb-4">
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === 'qa'
                ? 'Ask a cooking question...'
                : 'What do you want to cook?'
            }
            disabled={loading}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#6200ee] focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-[#6200ee] text-white rounded-full hover:bg-[#5500cc] active:bg-[#4800aa] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
