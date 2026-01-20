
export enum DietType {
  NONE = 'None',
  VEGAN = 'Vegan',
  VEGETARIAN = 'Vegetarian',
  PESCATARIAN = 'Pescatarian'
}

export enum Goal {
  BULKING = 'Bulking',
  FAT_LOSS = 'Fat Loss',
  BLOOD_SUGAR = 'Blood Sugar',
  FEEL_GOOD = 'Feel Good'
}

export enum Cuisine {
  HOME = 'Home-style',
  JAPANESE = 'Japanese',
  KOREAN = 'Korean',
  SEA = 'SEA',
  WESTERN = 'Western',
  MEDITERRANEAN = 'Mediterranean'
}

export interface SafetySettings {
  allergens: string[];
  noPork: boolean;
  noAlcohol: boolean;
  diet: DietType;
  sensitivity: 'Sensitive' | 'Normal' | 'Not Concerned';
}

export interface UserState {
  safety: SafetySettings;
  goal: Goal;
  todayFlavor: {
    cuisine: Cuisine;
    taste: string[];
    cooking: string[];
  };
}

export interface FoodItem {
  name: string;
  category: 'Protein' | 'Veg' | 'Carb' | 'Optional';
  label: string;
  imagePrompt: string;
  ingredients: string[];
}

export interface MealCombo {
  id: string;
  title: string;
  items: FoodItem[];
  safetyBanner: {
    matches: boolean;
    mayContain: string[];
  };
  explanation: string;
}

export interface BackpackItem {
  id: string;
  name: string;
  quantity: string;
  checked: boolean;
}
