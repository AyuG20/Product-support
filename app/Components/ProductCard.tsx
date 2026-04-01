import Link from 'next/link';
import { Product } from '../types/products.interface';

interface ProductCardProps {
  product: Product;
  isFeatured?: boolean;
  isSearchResult?: boolean;
}

export default function ProductCard({ product, isFeatured = false}: ProductCardProps) {
  return (
    <div className={`
      group flex flex-col h-full overflow-hidden rounded-2xl border transition-all 
      ${isFeatured
        ? 'border-blue-500 bg-blue-50/30 shadow-lg ring-1 ring-blue-500' // Featured Styles
        : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-xl' // Standard Styles
      }
    `}>
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 p-2">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Conditional Badge */}
        {isFeatured ? (
          <div className="absolute top-4 left-4 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-md">
            Featured Item
          </div>
        ) : (
          <div className="absolute top-4 left-4 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-600 backdrop-blur">
            {product.category}
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between">
          <h3 className={`font-bold line-clamp-2 leading-snug ${isFeatured ? 'text-blue-900 text-lg' : 'text-slate-900'}`}>
            {product.title}
          </h3>
          <span className={`ml-2 font-black ${isFeatured ? 'text-blue-700 text-xl' : 'text-slate-900 text-lg'}`}>
            ${product.price}
          </span>
        </div>
        
        <p className="mb-5 text-sm text-slate-500 italic">
          {product.brand}
        </p>

        {/* Action Button */}
        <Link
          href={`/products/${product.id}`}
          className={`
            mt-auto block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all active:scale-[0.98]
            ${isFeatured
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md' 
              : 'bg-slate-900 text-white hover:bg-blue-600'}
          `}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}