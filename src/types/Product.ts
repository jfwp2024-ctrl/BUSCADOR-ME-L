export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  salesCount: number;
  rating: number;
  reviewsCount: number;
  seller: string;
  isFreeShipping: boolean;
  isFullAd?: boolean;
  discount?: number;
  trend: 'up' | 'down' | 'stable';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}