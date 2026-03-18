'use server';

import { mealDb, recipeDb, userDb, predefinedTags } from '@/lib/db';
import { Meal, UserProfile, Recipe } from '@/types';

export async function getMeals(): Promise<Meal[]> {
  return mealDb.getAll() as Meal[];
}

export async function addMeal(meal: Omit<Meal, 'id' | 'createdAt'>): Promise<Meal> {
  return mealDb.add(meal) as Meal;
}

export async function updateMeal(id: string, updates: Partial<Meal>): Promise<void> {
  mealDb.update(id, updates);
}

export async function deleteMeal(id: string): Promise<void> {
  mealDb.delete(id);
}

export async function getRecipes(): Promise<Recipe[]> {
  return recipeDb.getAll() as Recipe[];
}

export async function addRecipe(recipe: Omit<Recipe, 'id'>): Promise<Recipe> {
  return recipeDb.add(recipe) as Recipe;
}

export async function getUser(): Promise<UserProfile & { theme: string }> {
  const user = userDb.get() as any;
  return {
    name: user.name,
    email: user.email,
    bio: user.bio,
    avatar: user.avatar,
    theme: user.theme || 'light'
  };
}

export async function updateUser(updates: Partial<UserProfile> & { theme?: string }): Promise<void> {
  userDb.update({
    name: updates.name ?? undefined,
    email: updates.email ?? undefined,
    bio: updates.bio ?? undefined,
    avatar: updates.avatar ?? undefined,
    theme: updates.theme
  });
}

export async function getAvailableTags(): Promise<string[]> {
  return predefinedTags;
}