"use client";

import { useEffect, useState } from "react";
import FormInput from "../Components/FormInput";
import ProductCard from "../Components/ProductCard";
import { Product } from "../types/products.interface";
import { getProducts, searchProducts } from "../ProductData/fetchProduct";

type FormFieldElement =
  | HTMLTextAreaElement
  | HTMLSelectElement
  | HTMLInputElement;

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  const fetchAllProducts = async () => {
    try {
      const { products } = await getProducts();
      setAllProducts(products);
    } catch (error) {
      console.error("Error fetching all products:", error);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<FormFieldElement>) => {
    const value = e.target.value;
    const cleanedValue = value.replace(/[^a-zA-Z0-9\s]/g, "");
    setSearchTerm(cleanedValue);
    if (cleanedValue.trim() === "") {
      setIsSearching(false);
      setSearchResults([]);
    }
    if (err) setErr(null);
  };

  const handleSearch = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (searchTerm.trim() === "") {
      setErr(null);
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    try {
      const { products: fetchedProducts } = (await searchProducts(
        searchTerm,
      )) || { products: [] };
      setErr(null);
      setIsSearching(true);
      setSearchResults(fetchedProducts);
    } catch (error) {
      console.error("Error searching products:", error);
      setSearchResults([]);
      setErr("An error occurred while searching for products.");
    }
  };

  return (
    <>
      <div className="mx-auto bg-slate-50 max-w-7xl px-4 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Search Products</h1>
          <p className="text-slate-500">
            Use the search bar below to find products by name, category, or
            brand.
          </p>
        </header>
        <div className="flex justify-center">
          <FormInput
            
            fields={[
              {
                label:"Search",
                name: "search",
                value: searchTerm,
                type: "text",
                placeholder: "Search for products...",
                error: err,
              },
            ]}
            onClick={handleSearch}
            onChange={handleInputChange}
            buttonText="Search"
          />
        </div>
      </div>
      <section className="max-w-6xl mx-auto px-6 py-10">
        {isSearching ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Search Results
            </h2>
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {searchResults.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-slate-500">No products found.</p>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              All Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {allProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
