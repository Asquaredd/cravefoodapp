import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'food-app.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS meals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    store TEXT,
    tags TEXT,
    image TEXT,
    calories INTEGER DEFAULT 0,
    protein INTEGER DEFAULT 0,
    carbs INTEGER DEFAULT 0,
    fat INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    ingredients TEXT,
    instructions TEXT,
    tags TEXT,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS user (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT DEFAULT 'Food Lover',
    email TEXT DEFAULT 'user@example.com',
    bio TEXT DEFAULT 'I love trying new foods!',
    avatar TEXT,
    theme TEXT DEFAULT 'light'
  );

  INSERT OR IGNORE INTO user (id) VALUES (1);
`);

export const mealDb = {
  getAll: () => {
    const rows = db.prepare('SELECT * FROM meals ORDER BY created_at DESC').all();
    return rows.map((row: any) => ({
      ...row,
      tags: row.tags ? JSON.parse(row.tags) : [],
      nutrition: row.calories || row.protein || row.carbs || row.fat ? {
        calories: row.calories,
        protein: row.protein,
        carbs: row.carbs,
        fat: row.fat
      } : undefined
    }));
  },

  add: (meal: { name: string; store: string; tags: string[]; image: string | null; nutrition?: { calories: number; protein: number; carbs: number; fat: number } }) => {
    const stmt = db.prepare(`
      INSERT INTO meals (name, store, tags, image, calories, protein, carbs, fat)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      meal.name, meal.store, JSON.stringify(meal.tags), meal.image,
      meal.nutrition?.calories || 0, meal.nutrition?.protein || 0,
      meal.nutrition?.carbs || 0, meal.nutrition?.fat || 0
    );
    return { id: result.lastInsertRowid.toString(), ...meal, createdAt: new Date() };
  },

  update: (id: string, updates: any) => {
    const current = db.prepare('SELECT * FROM meals WHERE id = ?').get(id) as any;
    if (!current) return;
    db.prepare(`UPDATE meals SET name = ?, store = ?, tags = ?, image = ?, calories = ?, protein = ?, carbs = ?, fat = ? WHERE id = ?`).run(
      updates.name ?? current.name, updates.store ?? current.store,
      updates.tags ? JSON.stringify(updates.tags) : current.tags,
      updates.image ?? current.image,
      updates.nutrition?.calories ?? current.calories,
      updates.nutrition?.protein ?? current.protein,
      updates.nutrition?.carbs ?? current.carbs,
      updates.nutrition?.fat ?? current.fat, id
    );
  },

  delete: (id: string) => db.prepare('DELETE FROM meals WHERE id = ?').run(id)
};

export const recipeDb = {
  getAll: () => {
    const rows = db.prepare('SELECT * FROM recipes ORDER BY created_at DESC').all();
    return rows.map((row: any) => ({
      ...row,
      ingredients: row.ingredients ? JSON.parse(row.ingredients) : [],
      instructions: row.instructions ? JSON.parse(row.instructions) : [],
      tags: row.tags ? JSON.parse(row.tags) : []
    }));
  },

  add: (recipe: { name: string; ingredients: string[]; instructions: string[]; tags: string[]; image: string | null }) => {
    const result = db.prepare(`INSERT INTO recipes (name, ingredients, instructions, tags, image) VALUES (?, ?, ?, ?, ?)`).run(
      recipe.name, JSON.stringify(recipe.ingredients), JSON.stringify(recipe.instructions), JSON.stringify(recipe.tags), recipe.image
    );
    return { id: result.lastInsertRowid.toString(), ...recipe };
  }
};

export const userDb = {
  get: () => db.prepare('SELECT * FROM user WHERE id = 1').get(),
  update: (updates: { name?: string; email?: string; bio?: string; avatar?: string; theme?: string }) => {
    const current = userDb.get() as any;
    db.prepare(`UPDATE user SET name = ?, email = ?, bio = ?, avatar = ?, theme = ? WHERE id = 1`).run(
      updates.name ?? current.name, updates.email ?? current.email, updates.bio ?? current.bio, updates.avatar ?? current.avatar, updates.theme ?? current.theme
    );
  }
};

export const predefinedTags = [
  'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Healthy', 'Fast Food', 'Homemade', 'Restaurant',
  'High Protein', 'Low Carb', 'Vegetarian', 'Vegan', 'Comfort Food', 'Quick', 'Seafood', 'Dessert'
];

export default db;