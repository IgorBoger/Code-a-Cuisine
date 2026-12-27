export const cookingTimes = ['', 'quick', 'medium', 'complex'] as const;
export const cuisines = [
  '',
  'german',
  'italian',
  'indian',
  'japanese',
  'gourmet',
  'fusion',
] as const;
export const diets = ['', 'vegetarian', 'vegan', 'keto', 'no-preferences'] as const;

/** A recipe draft can include groups without a selection. */
export interface Preferences {
  portions: number;
  cooks: number;
  cookingTime: (typeof cookingTimes)[number];
  cuisine: (typeof cuisines)[number];
  dietPreferences: (typeof diets)[number];
}
