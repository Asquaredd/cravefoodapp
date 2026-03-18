'use client';

import { useState, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import TagSelector from '@/components/TagSelector';

interface AddMealModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddMealModal({ isOpen, onClose }: AddMealModalProps) {
  const { addMeal } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [store, setStore] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlSubmit = () => {
    if (imageUrl.trim()) {
      setImage(imageUrl.trim());
      setImageUrl('');
      setShowUrlInput(false);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setShowUrlInput(false);
    setImageUrl('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMeal({
      name: name || 'Untitled Meal',
      store: store || 'Unknown',
      image,
      tags,
      nutrition: (calories || protein || carbs || fat) ? {
        calories: Number(calories) || 0,
        protein: Number(protein) || 0,
        carbs: Number(carbs) || 0,
        fat: Number(fat) || 0,
      } : undefined
    });
    setImage(null); setName(''); setStore(''); setTags([]); 
    setCalories(''); setProtein(''); setCarbs(''); setFat('');
    setShowUrlInput(false); setImageUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
      <div className="glass rounded-2xl sm:rounded-3xl max-w-lg w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold dark:text-white">Add New Meal</h2>
            <button onClick={onClose} className="p-2 -mr-2 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
              <svg className="w-5 h-5 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Image Section */}
            <div className="space-y-2">
              {image ? (
                <div className="relative aspect-[4/3] sm:aspect-[16/9] glass rounded-xl sm:rounded-2xl overflow-hidden">
                  <img src={image} alt="Meal" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    title="Remove image"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 aspect-[4/3] sm:aspect-[2/1] glass rounded-xl sm:rounded-2xl border-2 border-dashed border-gray-200/50 dark:border-gray-600/50 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/20 transition-all duration-300 hover-lift"
                  >
                    <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Upload</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowUrlInput(!showUrlInput)}
                    className="flex-1 aspect-[4/3] sm:aspect-[2/1] glass rounded-xl sm:rounded-2xl border-2 border-dashed border-gray-200/50 dark:border-gray-600/50 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/20 transition-all duration-300 hover-lift"
                  >
                    <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.876a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Image URL</span>
                  </button>
                </div>
              )}
              
              {/* URL Input */}
              {showUrlInput && !image && (
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Paste image URL..."
                    className="flex-1 px-3 py-2.5 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={handleImageUrlSubmit}
                    className="px-4 py-2.5 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleImageUpload} className="hidden" />

            {/* Form fields with better mobile sizing */}
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Meal Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Grilled Chicken Salad"
                  className="w-full px-4 py-3 sm:py-2.5 text-base sm:text-sm glass rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white placeholder-gray-400" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Where did you get it?</label>
                <input type="text" value={store} onChange={(e) => setStore(e.target.value)} placeholder="e.g., Whole Foods, Homemade"
                  className="w-full px-4 py-3 sm:py-2.5 text-base sm:text-sm glass rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white placeholder-gray-400" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tags (select up to 5)</label>
                <TagSelector selectedTags={tags} onChange={setTags} max={5} />
              </div>

              {/* Nutrition section */}
              <div className="pt-3 sm:pt-4 border-t border-gray-100/50 dark:border-gray-700/50">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">Nutrition (optional)</p>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[{ label: 'Cal', val: calories, set: setCalories }, { label: 'Protein', val: protein, set: setProtein }, { label: 'Carbs', val: carbs, set: setCarbs }, { label: 'Fat', val: fat, set: setFat }].map((field) => (
                    <div key={field.label}>
                      <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1 text-center">{field.label}</label>
                      <input type="number" value={field.val} onChange={(e) => field.set(e.target.value)} placeholder="0"
                        className="w-full px-2 py-2.5 sm:py-2 text-base sm:text-sm text-center glass rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" className="w-full py-3.5 sm:py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 hover-lift glow text-base sm:text-sm">
              Add Meal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}