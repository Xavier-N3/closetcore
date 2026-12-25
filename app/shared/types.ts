export type ColorSeason = 'spring' | 'summer' | 'autumn' | 'winter';

export type Category =
  | 'tops'
  | 'bottoms'
  | 'dresses'
  | 'shoes'
  | 'accessories'
  | 'outerwear';

export type Occasion = 'casual' | 'work' | 'formal' | 'sporty' | 'date' | 'event';
export type Season = 'spring' | 'summer' | 'fall' | 'winter';
export type Condition = 'new' | 'like-new' | 'good' | 'fair';

export interface Profile {
  id: string;
  email: string | null;
  name: string | null;
  avatar_url: string | null;
  color_season: ColorSeason | null;
  skin_tone: string | null;
  hair_color: string | null;
  eye_color: string | null;
  style_preferences: string[];
  created_at: string;
  updated_at: string;
  plan?: 'free' | 'pro' | null;
  plan_period_end?: string | null;
  stripe_customer_id?: string | null;
  stripe_subscription_id?: string | null;
}

export interface ClosetItem {
  id: string;
  user_id: string;
  name: string;
  category: Category;
  subcategory: string | null;
  color: string | null;
  color_family: string | null;
  brand: string | null;
  size: string | null;
  season: Season[];
  occasion: Occasion[];
  image_url: string | null;
  thumbnail_url: string | null;
  purchase_date: string | null;
  purchase_price: number | null;
  wear_count: number;
  condition: Condition | null;
  is_favorite: boolean;
  notes: string | null;
  created_at: string;
}

export interface Outfit {
  id: string;
  user_id: string;
  name: string;
  item_ids: string[];
  occasion: Occasion | null;
  season: Season | null;
  weather: Record<string, unknown> | null;
  is_favorite: boolean;
  times_worn: number;
  last_worn: string | null;
  created_at: string;
}

export interface PerSeasonPalette {
  primary: string[];
  secondary: string[];
  accent: string[];
  neutral: string[];
  avoid: string[];
}

export interface ColorPalette {
  user_id: string;
  season: ColorSeason | null;
  primary_colors: string[];
  secondary_colors: string[];
  accent_colors: string[];
  neutral_colors: string[];
  avoid_colors: string[];
  per_season_palettes: Record<ColorSeason, PerSeasonPalette> | null;
  undertone: string | null;
  rationale: string | null;
  updated_at: string;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ItemAnalysis {
  name: string;
  category: Category;
  subcategory: string;
  color: string;
  color_family: string;
  brand: string | null;
  season: Season[];
  occasion: Occasion[];
  bounding_box?: BoundingBox | null;
}

export interface OutfitAnalysis {
  outfit_name: string;
  items: ItemAnalysis[];
}

export interface ClosetAnalysis {
  items: ItemAnalysis[];
}

export type OutfitVibe =
  | 'minimal'
  | 'polished'
  | 'sporty'
  | 'edgy'
  | 'romantic'
  | 'classic'
  | 'monochrome'
  | 'casual-cool'
  | 'going-out'
  | 'layered'
  | 'bold-accent';

export interface OutfitSuggestion {
  name: string;
  item_ids: string[];
  occasion: Occasion | null;
  rationale: string;
  vibe?: OutfitVibe | null;
  score?: number | null;
}

export interface OutfitSuggestionResult {
  suggestions: OutfitSuggestion[];
}

export interface PaletteHint {
  season: ColorSeason | null;
  undertone: string | null;
  primary_colors: string[];
  neutral_colors: string[];
  avoid_colors: string[];
}

export interface FoundImage {
  url: string;
  thumbnail: string;
  source: string;
  title: string;
}

export interface FindItemImageResult {
  query: string;
  results: FoundImage[];
}

export interface UsageReport {
  plan: 'free' | 'pro';
  item_count: number;
  item_limit: number;
  features: Record<
    string,
    {
      used: number;
      limit: number;
      period: 'month' | 'all';
    }
  >;
}

export interface QuotaError {
  type: 'quota_exceeded' | 'auth_required' | 'config_error';
  feature?: string;
  plan?: 'free' | 'pro';
  limit?: number;
  used?: number;
  period?: string;
  message: string;
}

export interface PaletteAnalysis {
  best_season: ColorSeason;
  undertone: 'warm' | 'cool' | 'neutral';
  skin_tone_hex: string;
  hair_color_hex: string;
  eye_color_hex: string;
  rationale: string;
  primary_colors: string[];
  secondary_colors: string[];
  accent_colors: string[];
  neutral_colors: string[];
  avoid_colors: string[];
  per_season_palettes: Record<ColorSeason, PerSeasonPalette>;
}

export const CATEGORIES: Category[] = [
  'tops',
  'bottoms',
  'dresses',
  'shoes',
  'accessories',
  'outerwear',
];

export const SEASONS: Season[] = ['spring', 'summer', 'fall', 'winter'];

export const OCCASIONS: Occasion[] = [
  'casual',
  'work',
  'formal',
  'sporty',
  'date',
  'event',
];
