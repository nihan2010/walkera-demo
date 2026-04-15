import React from 'react';
import ProductCard from '../components/ProductCard';

const trendingProducts = [
  { id: 1, name: 'Air Jordan 1 Retro High', brand: 'NIKE', price: 12000, category: 'Hype' },
  { id: 2, name: 'Yeezy Boost 350 V2', brand: 'ADIDAS', price: 9500, category: 'Runner' },
  { id: 3, name: 'Dunk Low Panda', brand: 'NIKE', price: 8000, category: 'Classic' },
];

const mainDrop = [
  { id: 4, name: 'New Balance 550', brand: 'NB', price: 10500 },
  { id: 5, name: 'Air Max 95 OG', brand: 'NIKE', price: 11000 },
  { id: 6, name: 'Vans Old Skool', brand: 'VANS', price: 4500 },
  { id: 7, name: 'Forum Low', brand: 'ADIDAS', price: 7500 },
];

export default function Home() {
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
        </div>
      </section>
    </div>
  );
}
