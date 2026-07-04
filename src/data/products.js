// Re-export product data so you can edit either products.json or this array.
// To use JSON: import products from '../data/products.json';
// To use constants: import { products } from '../data/products';

import productsJson from './products.json';

export const products = productsJson;

export const featuredProducts = productsJson.filter((p) => p.featured);

export function getProductById(id) {
  return productsJson.find((p) => p.id === id) ?? null;
}
