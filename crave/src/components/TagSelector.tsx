'use client';

import { useApp } from '@/context/AppContext';

interface TagSelectorProps {
  selectedTags: string[];
  onChange: (tags: string[]) => void;
  max?: number;
}

export default function TagSelector({ selectedTags, onChange, max = 5 }: TagSelectorProps) {
  const { availableTags } = useApp();

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter(t => t !== tag));
    } else if (selectedTags.length < max) {
      onChange([...selectedTags, tag]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {availableTags.map(tag => {
        const isSelected = selectedTags.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            onClick={() => toggleTag(tag)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover-lift ${
              isSelected
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white glow'
                : 'glass text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50'
            }`}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}