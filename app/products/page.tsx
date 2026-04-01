import ProductCard from "../Components/ProductCard";
import {getProducts} from "../ProductData/fetchProduct";
import { Product } from "../types/products.interface";

export default async function ProductsPage() {
  const { products } = await getProducts();
  return (
    <>
      <div className="mx-auto bg-slate-50 max-w-7xl px-4 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Product Support Catalog
          </h1>
          <p className="text-slate-500">
            Select a product to view technical details or raise a ticket.
          </p>
        </header>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map(
            (item:Product) => (
              <ProductCard key={item.id} product={item} />
            ),
          )}
        </div>
      </div>
    </>
  );
}
