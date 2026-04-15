import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { inventory } = useStore();

  // Simple logic to split inventory into "Trending" (first 3) and "Main Drop" (rest)
  const trendingProducts = inventory.slice(0, 3);
  const mainDrop = inventory.slice(3);

  return (
    <div className="pb-24 pt-6 px-4 space-y-10 min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="font-display text-4xl text-white tracking-wider">
          WALKERA<span className="text-[#FF4D00]">.</span>
        </h1>
        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center font-display text-white/50 bg-white/5">
          W
        </div>
      </header>

      {/* Trending Horizontal Scroll */}
      {trendingProducts.length > 0 && (
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-display text-2xl text-white">Trending Now</h2>
            <span className="text-[#FF4D00] text-xs font-bold uppercase tracking-wider font-sans">View All</span>
          </div>
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} layout="horizontal" />
            ))}
          </div>
        </section>
      )}

      {/* Main Drop Vertical Grid */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h2 className="font-display text-2xl text-white">Main Drop</h2>
          <span className="text-white/50 text-xs font-mono">Latest Arrivals</span>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {mainDrop.map(product => (
            <ProductCard key={product.id} product={product} layout="vertical" />
          ))}
          {mainDrop.length === 0 && trendingProducts.length === 0 && (
            <div className="text-center py-10 text-white/30 border border-dashed border-white/10 rounded-xl text-sm font-sans">
              No sneakers in stock. Add items via Admin panel.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
