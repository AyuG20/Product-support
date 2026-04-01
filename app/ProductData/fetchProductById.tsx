export default async function getProductById(prodId: string) {
  const res = await fetch(`https://dummyjson.com/products/${prodId}`);
  if (!res.ok) throw new Error('Failed to fetch product'); // Triggers error.tsx
  return res.json();
}