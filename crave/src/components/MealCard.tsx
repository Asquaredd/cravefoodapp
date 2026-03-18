'use client';

import { useState, useRef } from 'react';
import { Meal } from '@/types';
import { useApp } from '@/context/AppContext';
import TagSelector from '@/components/TagSelector';

interface MealCardProps {
  meal: Meal;
}

export default function MealCard({ meal }: MealCardProps) {
  const { updateMeal, deleteMeal } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(meal);
  const [editImage, setEditImage] = useState<string | null>(meal.image);
  const [showDelete, setShowDelete] = useState(false);
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImage(reader.result as string);
        setShowImageOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlSubmit = () => {
    if (imageUrl.trim()) {
      setEditImage(imageUrl.trim());
      setImageUrl('');
      setShowImageOptions(false);
    }
  };

  const handleRemoveImage = () => {
    setEditImage(null);
    setShowImageOptions(false);
  };

  const handleSave = () => {
    updateMeal(meal.id, { 
      ...editData, 
      image: editImage,
      nutrition: editData.nutrition 
    });
    setIsEditing(false);
    setShowImageOptions(false);
  };

  const handleCancelEdit = () => {
    setEditData(meal);
    setEditImage(meal.image);
    setIsEditing(false);
    setShowImageOptions(false);
    setImageUrl('');
  };

  // Get emoji based on tags when no image
  const getTagEmoji = (tags: string[]) => {
    const tagEmojis: Record<string, string> = {
      'breakfast': '🍳',
      'lunch': '🥗',
      'dinner': '🍽️',
      'snack': '🍿',
      'dessert': '🍰',
      'drink': '🥤',
      'coffee': '☕',
      'pizza': '🍕',
      'burger': '🍔',
      'sushi': '🍣',
      'tacos': '🌮',
      'salad': '🥬',
      'pasta': '🍝',
      'asian': '🥢',
      'mexican': '🌯',
      'american': '🍟',
      'healthy': '🥑',
      'fast': '⚡',
      'favorite': '⭐',
    };
    
    const lowerTags = tags.map(t => t.toLowerCase());
    for (const tag of lowerTags) {
      if (tagEmojis[tag]) return tagEmojis[tag];
    }
    return '🍴';
  };

  const tagEmoji = getTagEmoji(meal.tags);
  const displayImage = isEditing ? editImage : meal.image;

  return (
    <div className="glass rounded-2xl overflow-hidden hover-lift transition-all duration-300 animate-fade-in">
      {/* Image Section */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
        {displayImage ? (
          <img 
            src={displayImage} 
            alt={meal.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className="text-6xl emoji-bounce">{tagEmoji}</span>
          </div>
        )}
        
        {/* Image Actions (non-editing mode) */}
        {!isEditing && (
          <div className="absolute top-2 right-2 flex gap-1">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-lg shadow-sm hover:bg-white dark:hover:bg-gray-700 transition-colors"
              title="Edit"
            >
              <svg className="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {isEditing ? (
          <div className="space-y-3">
            {/* Image Options */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Image</label>
              
              {/* Current Image Preview */}
              {editImage && (
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-2">
                  <img src={editImage} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-1 right-1 p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    title="Remove image"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
              
              {/* Image Options Buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setShowImageOptions(!showImageOptions)}
                  className="flex-1 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.876a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  Link
                </button>
              </div>
              
              {/* URL Input */}
              {showImageOptions && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Paste image URL..."
                    className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={handleImageUrlSubmit}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>

            {/* Meal Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Meal Name</label>
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                placeholder="Meal name"
              />
            </div>
            
            {/* Store */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Store/Restaurant</label>
              <input
                type="text"
                value={editData.store}
                onChange={(e) => setEditData({ ...editData, store: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                placeholder="Store/Restaurant"
              />
            </div>
            
            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tags</label>
              <TagSelector selectedTags={editData.tags} onChange={(tags) => setEditData({ ...editData, tags })} max={5} />
            </div>
            
            {/* Nutrition */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nutrition</label>
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1 text-center">Cal</label>
                  <input
                    type="number"
                    value={editData.nutrition?.calories ?? ''}
                    onChange={(e) => setEditData({ 
                      ...editData, 
                      nutrition: { ...editData.nutrition, calories: Number(e.target.value) || 0, protein: editData.nutrition?.protein ?? 0, carbs: editData.nutrition?.carbs ?? 0, fat: editData.nutrition?.fat ?? 0 }
                    })}
                    className="w-full px-2 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1 text-center">Protein</label>
                  <input
                    type="number"
                    value={editData.nutrition?.protein ?? ''}
                    onChange={(e) => setEditData({ 
                      ...editData, 
                      nutrition: { ...editData.nutrition, calories: editData.nutrition?.calories ?? 0, protein: Number(e.target.value) || 0, carbs: editData.nutrition?.carbs ?? 0, fat: editData.nutrition?.fat ?? 0 }
                    })}
                    className="w-full px-2 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1 text-center">Carbs</label>
                  <input
                    type="number"
                    value={editData.nutrition?.carbs ?? ''}
                    onChange={(e) => setEditData({ 
                      ...editData, 
                      nutrition: { ...editData.nutrition, calories: editData.nutrition?.calories ?? 0, protein: editData.nutrition?.protein ?? 0, carbs: Number(e.target.value) || 0, fat: editData.nutrition?.fat ?? 0 }
                    })}
                    className="w-full px-2 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1 text-center">Fat</label>
                  <input
                    type="number"
                    value={editData.nutrition?.fat ?? ''}
                    onChange={(e) => setEditData({ 
                      ...editData, 
                      nutrition: { ...editData.nutrition, calories: editData.nutrition?.calories ?? 0, protein: editData.nutrition?.protein ?? 0, carbs: editData.nutrition?.carbs ?? 0, fat: Number(e.target.value) || 0 }
                    })}
                    className="w-full px-2 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
            
            {/* Save/Cancel Buttons */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={handleSave}
                className="flex-1 py-2.5 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
              >
                Save Changes
              </button>
              <button
                onClick={handleCancelEdit}
                className="flex-1 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">{meal.name}</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button
                  onClick={() => setShowDelete(true)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">{meal.store}</span>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {meal.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            {meal.nutrition && (
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 grid grid-cols-4 gap-2 text-center text-xs">
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{meal.nutrition.calories}</div>
                  <div className="text-gray-400">Cal</div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{meal.nutrition.protein}g</div>
                  <div className="text-gray-400">Protein</div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{meal.nutrition.carbs}g</div>
                  <div className="text-gray-400">Carbs</div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{meal.nutrition.fat}g</div>
                  <div className="text-gray-400">Fat</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation */}
      {showDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Delete Meal?</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteMeal(meal.id);
                  setShowDelete(false);
                }}
                className="flex-1 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}