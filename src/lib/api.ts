import { Product, ProductsResponse } from '@/types';

const BASE_URL = 'https://dummyjson.com';

export async function getProducts(params?: { limit?: number; skip?: number }): Promise<ProductsResponse> {
  const { limit = 8, skip = 0 } = params || {};
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  
  return res.json();
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/products/categories`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }
  
  // dummyjson new categories API returns array of objects with name, slug, url.
  // wait, older api returned array of strings. I should map it properly if it returns objects.
  const data = await res.json();
  if (data.length > 0 && typeof data[0] === 'object') {
    return data.map((c: any) => c.slug);
  }
  return data;
}

export async function getProductsByCategory(category: string, params?: { limit?: number; skip?: number }): Promise<ProductsResponse> {
  const { limit = 8, skip = 0 } = params || {};
  const res = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`);
  
  if (!res.ok) {
    throw new Error(`Failed to fetch products for category: ${category}`);
  }
  
  return res.json();
}

export async function searchProducts(query: string, params?: { limit?: number; skip?: number }): Promise<ProductsResponse> {
  const { limit = 8, skip = 0 } = params || {};
  const res = await fetch(`${BASE_URL}/products/search?q=${query}&limit=${limit}&skip=${skip}`);
  
  if (!res.ok) {
    throw new Error(`Failed to search products with query: ${query}`);
  }
  
  return res.json();
}

export async function getProduct(id: string | number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  
  if (!res.ok) {
    throw new Error(`Failed to fetch product with id: ${id}`);
  }
  
  return res.json();
}
