import { notFound } from 'next/navigation';

async function getProduct(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

const titleColor = 'text-slate-900';

export default async function ProductDetailPage({ params }: { params: Promise<{ prodId: string }> }) {
  const {prodId} = await params;
  const product = await getProduct(prodId);

  if (!product) notFound();

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      
      <div className="w-full max-w-7xl bg-white rounded-md shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 p-10 lg:p-12 overflow-hidden border border-slate-100">
        
        <div className="md:col-span-3 lg:col-span-3 flex items-center justify-center border border-slate-100 rounded-lg bg-slate-50 p-6 shadow-inner relative">
          <div className="w-full max-w-[180px] aspect-square transition-transform duration-300 hover:scale-105">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-full w-full object-contain filter drop-shadow-xl mix-blend-multiply"
            />
          </div>
          {/* Discount Badge - Essential for marketing vibe */}
          <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md uppercase tracking-widest">
            Special Offer
          </span>
        </div>

        {/* RIGHT AREA: DETAILS (9/12 of the grid) */}
        <div className="flex flex-col justify-center md:col-span-9 lg:col-span-9">
          
          {/* Title & Metadata */}
          <div className="mb-7 border-b border-slate-200 p-5">
            <h1 className={`text-2xl font-bold ${titleColor} tracking-tight leading-tight md:text-3xl`}>
              {product.title}
            </h1>
            <h1>
                {product.price > 1000 ? (
                  <span className="ml-4 text-xl font-extrabold text-rose-600">
                    ${product.price
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                        </span>
                ) : (   
                  <span className="text-lg font-bold text-slate-900">
                    ${product.price}
                  </span>
                )}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{product.brand}</span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
                {product.category}
              </span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span className="font-mono text-slate-500">ID: {prodId}</span>
            </div>
          </div>

          {/* Description Section */}
          <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-5 md:px-6 md:py-6">
            <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Product Overview</h3>
            <p className="max-w-4xl text-base leading-7 text-black">
              {product.description}
            </p>
          </div>

          {/* Specification Grid (Internal nested grid) */}
          <div className="mb-10 p-5 grid grid-cols-2 gap-6 rounded-xl border border-slate-200 bg-slate-50    md:grid-cols-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Availability</p>
              <p className={`mt-1 text-sm font-bold ${product.stock > 0 ? 'text-black' : 'text-red-600'}`}>
                {product.stock > 0 ? `${product.stock} Units In Stock` : 'Out of Stock'}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Rating</p>
              <p className={`mt-1 text-sm font-bold ${product.stock > 0 ? 'text-black' : 'text-red-600'}`}>
                {product.rating} ⭐
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
