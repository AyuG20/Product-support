export async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=12');
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function getFeaturedProducts() {
  const featuredRes = await fetch('https://dummyjson.com/products');
  const topRated = featuredRes.ok ? (await featuredRes.json()).products.sort((a: { rating: number }, b: { rating: number }) => b.rating - a.rating).slice(0, 5) : [];
  if (!featuredRes.ok) throw new Error('Failed to fetch products'); // Triggers error.tsx
  return { products: topRated };
}

export async function searchProducts(query: string) {
  const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Failed to search products');
  return res.json();
}