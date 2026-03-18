'use client';

import { useApp } from '@/context/AppContext';

export default function NutritionPage() {
  const { meals } = useApp();

  const totals = meals.reduce((acc, meal) => {
    if (meal.nutrition) {
      acc.calories += meal.nutrition.calories;
      acc.protein += meal.nutrition.protein;
      acc.carbs += meal.nutrition.carbs;
      acc.fat += meal.nutrition.fat;
    }
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const mealsWithNutrition = meals.filter(m => m.nutrition);
  const avgCalories = mealsWithNutrition.length > 0 ? Math.round(totals.calories / mealsWithNutrition.length) : 0;

  const tagBreakdown = meals.reduce((acc, meal) => {
    if (meal.nutrition && meal.tags.length > 0) {
      meal.tags.forEach(tag => {
        if (!acc[tag]) acc[tag] = { calories: 0, protein: 0, carbs: 0, fat: 0, count: 0 };
        acc[tag].calories += meal.nutrition!.calories;
        acc[tag].protein += meal.nutrition!.protein;
        acc[tag].carbs += meal.nutrition!.carbs;
        acc[tag].fat += meal.nutrition!.fat;
        acc[tag].count += 1;
      });
    }
    return acc;
  }, {} as Record<string, { calories: number; protein: number; carbs: number; fat: number; count: number }>);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">Nutrition Overview</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger-children">
          <div className="glass rounded-2xl p-5 hover-lift transition-all duration-300">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Calories</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{totals.calories.toLocaleString()}</p>
            <p className="text-xs text-gray-400 mt-1">across {meals.length} meals</p>
          </div>
          <div className="glass rounded-2xl p-5 hover-lift transition-all duration-300">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Avg Calories/Meal</p>
            <p className="text-2xl sm:text-3xl font-bold text-emerald-500 glow">{avgCalories}</p>
            <p className="text-xs text-gray-400 mt-1">per meal tracked</p>
          </div>
          <div className="glass rounded-2xl p-5 hover-lift transition-all duration-300">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Protein</p>
            <p className="text-2xl sm:text-3xl font-bold text-blue-500">{totals.protein}g</p>
            <p className="text-xs text-gray-400 mt-1">{Math.round(totals.protein / 4)}g carbs saved</p>
          </div>
          <div className="glass rounded-2xl p-5 hover-lift transition-all duration-300">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Carbs</p>
            <p className="text-2xl sm:text-3xl font-bold text-amber-500">{totals.carbs}g</p>
            <p className="text-xs text-gray-400 mt-1">energy from carbs</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 mb-8 animate-fade-in">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Macro Breakdown</h2>
          <div className="h-4 bg-gray-100/50 dark:bg-gray-700/50 rounded-full overflow-hidden flex">
            {totals.protein > 0 && (
              <div className="bg-blue-500 h-full" style={{ width: `${Math.min(100, (totals.protein * 4 / (totals.protein * 4 + totals.carbs * 4 + totals.fat * 9 + 1)) * 100)}%` }} />
            )}
            {totals.carbs > 0 && (
              <div className="bg-amber-500 h-full" style={{ width: `${Math.min(100, (totals.carbs * 4 / (totals.protein * 4 + totals.carbs * 4 + totals.fat * 9 + 1)) * 100)}%` }} />
            )}
            {totals.fat > 0 && (
              <div className="bg-rose-500 h-full" style={{ width: `${Math.min(100, (totals.fat * 9 / (totals.protein * 4 + totals.carbs * 4 + totals.fat * 9 + 1)) * 100)}%` }} />
            )}
          </div>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <span className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              Protein ({totals.protein}g)
            </span>
            <span className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
              Carbs ({totals.carbs}g)
            </span>
            <span className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <span className="w-3 h-3 bg-rose-500 rounded-full"></span>
              Fat ({totals.fat}g)
            </span>
          </div>
        </div>

        {Object.keys(tagBreakdown).length > 0 && (
          <div className="glass rounded-2xl p-6 animate-fade-in">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Nutrition by Category</h2>
            <div className="space-y-4">
              {Object.entries(tagBreakdown).map(([tag, data]) => (
                <div key={tag} className="flex items-center gap-4">
                  <span className="w-24 text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{tag}</span>
                  <span className="text-xs text-gray-400 w-12">{data.count} meals</span>
                  <div className="flex-1 h-2 bg-gray-100/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full" style={{ width: `${Math.min(100, (data.calories / Math.max(totals.calories, 1)) * 100)}%` }} />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-20 text-right">{data.calories} cal</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {mealsWithNutrition.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl animate-fade-in">
            <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📊</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No nutrition data yet</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Add nutrition info to your meals to see stats</p>
          </div>
        )}
      </div>
    </div>
  );
}