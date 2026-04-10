export type BodyType = 'pear' | 'apple' | 'rectangle' | 'hourglass' | 'inverted-triangle';
export type SkinTone = 'light' | 'medium' | 'dark' | 'tan' | 'deep';
export type Gender = 'male' | 'female' | 'unisex';
export type Occasion = 'casual' | 'university' | 'wedding' | 'office' | 'party';
export type Weather = 'hot' | 'cold' | 'mild';

export interface Outfit {
  id: string;
  name: string;
  brand?: string;
  pattern?: string;
  description: string;
  image: string;
  gallery?: string[];
  category: string;
  price: number;
  tags: string[];
  suitableFor: {
    bodyTypes: BodyType[];
    skinTones: SkinTone[];
    gender: Gender;
    occasions: Occasion[];
    weather: Weather[];
    stylistTip?: string;
  };
}

export interface WardrobeItem {
  id: string;
  name: string;
  image: string;
  gallery?: string[];
  category: string;
}
