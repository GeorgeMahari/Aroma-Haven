
export enum Category {
  CoffeeBeans = 'Cafea boabe',
  GroundCoffee = 'Cafea măcinată',
  GreenTea = 'Ceai verde',
  BlackTea = 'Ceai negru',
  HerbalTea = 'Ceai herbal'
}

export enum SortOption {
  PriceAsc = 'Preț crescător',
  PriceDesc = 'Preț descrescător',
  AlphaAZ = 'Alfabetic A-Z'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  description: string;
  origin: string;
  intensity: number;
  weight: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
