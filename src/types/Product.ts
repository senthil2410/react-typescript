export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export type ProductFilters = {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
};

export type FilterParams = Partial<ProductFilters>;