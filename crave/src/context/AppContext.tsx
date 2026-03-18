'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Meal, UserProfile, Recipe } from '@/types';
import { 
  getMeals, addMeal as addMealAction, updateMeal as updateMealAction, 
  deleteMeal as deleteMealAction, getRecipes, addRecipe as addRecipeAction,
  getUser, updateUser as updateUserAction, getAvailableTags 
} from '@/actions/appActions';

interface AppContextType {
  meals: Meal[];
  addMeal: (meal: Omit<Meal, 'id' | 'createdAt'>) => Promise<void>;
  updateMeal: (id: string, meal: Partial<Meal>) => Promise<void>;
  deleteMeal: (id: string) => Promise<void>;
  user: UserProfile;
  updateUser: (user: Partial<UserProfile>) => Promise<void>;
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id'>) => Promise<void>;
  theme: 'light' | 'dark';
  toggleTheme: () => Promise<void>;
  availableTags: string[];
}

const defaultUser: UserProfile = {
  name: 'Food Lover',
  email: 'user@example.com',
  avatar: null,
  bio: 'I love trying new foods!'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  useEffect(() => {
    getMeals().then(setMeals).catch(console.error);
    getRecipes().then(setRecipes).catch(console.error);
    getAvailableTags().then(setAvailableTags).catch(console.error);
    getUser().then((u) => {
      setUser({ name: u.name, email: u.email, bio: u.bio, avatar: u.avatar });
      setTheme(u.theme as 'light' | 'dark');
    }).catch(console.error);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addMeal = async (meal: Omit<Meal, 'id' | 'createdAt'>) => {
    const newMeal = await addMealAction(meal);
    setMeals(prev => [newMeal, ...prev]);
  };

  const updateMeal = async (id: string, updates: Partial<Meal>) => {
    await updateMealAction(id, updates);
    setMeals(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteMeal = async (id: string) => {
    await deleteMealAction(id);
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const updateUser = async (updates: Partial<UserProfile>) => {
    await updateUserAction(updates);
    setUser(prev => ({ ...prev, ...updates }));
  };

  const addRecipe = async (recipe: Omit<Recipe, 'id'>) => {
    const newRecipe = await addRecipeAction(recipe);
    setRecipes(prev => [...prev, newRecipe]);
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    await updateUserAction({ theme: newTheme });
    setTheme(newTheme);
  };

  return (
    <AppContext.Provider value={{
      meals, addMeal, updateMeal, deleteMeal, user, updateUser, recipes, addRecipe, theme, toggleTheme, availableTags
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}