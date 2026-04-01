export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  brand?: string;
  description?: string;
  stock?: number;
}