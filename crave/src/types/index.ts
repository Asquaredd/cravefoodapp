export interface Meal {
  id: string;
  image: string | null;
  name: string;
  store: string;
  tags: string[];
  nutrition?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  createdAt: Date;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string | null;
  bio: string;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
  image: string | null;
}