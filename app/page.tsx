import NavCard from './Components/NavigationCard';
import ProductCard from './Components/ProductCard';
import {getFeaturedProducts} from './ProductData/fetchProduct';
import { Product } from './types/products.interface';

export default async function Dashboard() {
  const { products: featuredProducts } = await getFeaturedProducts();
  const navItems = [
    {
      title: "View Products",
      href: "/products",
      icon: "📦",
      color: "bg-blue-50"
    },
    {
      title: "Search Products",
      href: "/search",
      icon: "🔍",
      color: "bg-orange-50"
    },
    {
      title: "Support Request",
      href: "/support",
      icon: "🛠️",
      color: "bg-green-50"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* 1. Intro / Hero Section (Flipkart Blue Header) */}
      <section className="bg-[#2874f0] py-16 px-6 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-4 tracking-tight">
            Product Support Portal
          </h1>
          <p className="text-blue-100 text-lg font-medium">
            Welcome back! Manage your purchases, find technical documentation, or get expert help in seconds.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 -mt-10 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {navItems.map((item, index) => (
            <NavCard 
              key={index}
              title={item.title}
              href={item.href}
              icon={item.icon}
              color={item.color}
            />
          ))}

        </div>
      </section>
        {/* 3. Featured Products Section */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product: Product) => (
            <ProductCard 
              key={product.id} product={product} isFeatured = {true}
            />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center text-slate-400 text-xs font-bold uppercase tracking-widest gap-4">
          <p>Created By: Ayush Gupta</p>
        </div>
      </section>
    </main>
  );
}