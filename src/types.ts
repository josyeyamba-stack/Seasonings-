export interface Product {
  id: string;
  name: string;
  size: string;
  price: number; // In ZAR (R)
  category: string;
  description: string;
  benefits: string[];
  color: string; // Used for UI decoration (e.g., green, red, amber, gray)
  badge?: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  spicesUsed: string[];
  prepTime: string;
  cookTime: string;
  servings: number;
  ingredients: string[];
  instructions: string[];
  imageUrl: string;
}
