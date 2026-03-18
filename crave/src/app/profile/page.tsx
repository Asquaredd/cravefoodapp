'use client';

import { useState, useRef } from 'react';
import { useApp } from '@/context/AppContext';

export default function ProfilePage() {
  const { user, updateUser, meals } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(user);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    updateUser(editData);
    setIsEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditData({ ...editData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const stats = [
    { label: 'Total Meals', value: meals.length },
    { label: 'Unique Tags', value: new Set(meals.flatMap(m => m.tags)).size },
    { label: 'Stores Visited', value: new Set(meals.map(m => m.store)).size },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="glass rounded-2xl overflow-hidden mb-6 animate-fade-in">
          <div className="h-24 bg-gradient-to-r from-emerald-400 to-cyan-400 glow-pulse"></div>
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-12 sm:-mt-8 gap-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl glass p-1 shadow-lg">
                  {editData.avatar || user.avatar ? (
                    <img src={editData.avatar || user.avatar || ''} alt="Avatar" className="w-full h-full rounded-xl object-cover" />
                  ) : (
                    <div className="w-full h-full rounded-xl bg-gray-100/50 dark:bg-gray-700/50 flex items-center justify-center">
                      <span className="text-4xl">👤</span>
                    </div>
                  )}
                </div>
                {isEditing && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 p-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg shadow-lg hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 hover-lift"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              </div>
              
              <div className="flex-1 text-center sm:text-left mt-2 sm:mt-0">
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="text-2xl font-bold border-b-2 border-emerald-500 focus:outline-none bg-transparent dark:text-white"
                  />
                ) : (
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                )}
                <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</p>
              </div>

              <button
                onClick={() => isEditing ? handleSave() : (setEditData(user), setIsEditing(true))}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 hover-lift glow"
              >
                {isEditing ? 'Save' : 'Edit Profile'}
              </button>
            </div>

            <div className="mt-4">
              {isEditing ? (
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white placeholder-gray-400 resize-none"
                  rows={2}
                />
              ) : (
                <p className="text-gray-600 dark:text-gray-300">{user.bio}</p>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6 stagger-children">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass rounded-2xl p-4 text-center hover-lift transition-all duration-300 animate-fade-in">
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl divide-y divide-gray-100/50 dark:divide-gray-700/50 animate-fade-in">
          <div className="p-4 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100/50 dark:bg-gray-700/50 rounded-lg">
                <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <span className="font-medium dark:text-white">Notifications</span>
            </div>
            <button className="w-11 h-6 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full relative transition-all duration-300 glow">
              <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
            </button>
          </div>
          <div className="p-4 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100/50 dark:bg-gray-700/50 rounded-lg">
                <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="font-medium dark:text-white">Privacy</span>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <div className="p-4 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100/50 dark:bg-gray-700/50 rounded-lg">
                <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="font-medium dark:text-white">About</span>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}