export interface Ingredient {
  name: string;
  amount: string;
  category: string;
}

export interface Meal {
  title: string;
  type: 'Sarapan' | 'Makan Siang' | 'Makan Malam' | 'Camilan';
  description: string;
  ingredients: Ingredient[];
  calories?: number;
}

export interface DayPlan {
  day: string;
  meals: Meal[];
}

export interface GroceryItem {
  name: string;
  amount: string;
  category: string;
  checked: boolean;
}

export interface MenuPlan {
  days: DayPlan[];
  shoppingList: GroceryItem[];
}

export interface MenuPreferences {
  diet: string;
  duration: number; // in days
  servings: number;
  budget: 'Hemat' | 'Sedang' | 'Mewah';
  exclusions: string[];
}

export interface SavedPlan {
  id: string;
  createdAt: string;
  preferences: MenuPreferences;
  plan: MenuPlan;
}

