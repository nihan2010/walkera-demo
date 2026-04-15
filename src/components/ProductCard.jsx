import React from 'react';
import { useStore } from '../context/StoreContext';

const SIZES = [7, 8, 9, 10]; // UK sizes

export default function ProductCard({ product, layout = 'vertical' }) {
  const { openCheckout } = useStore();

  const handleSizeSelect = (size) => {
    openCheckout(product, size);
  };

  if (layout === 'horizontal') {
    return (
      <div className="flex-none w-64 glass-panel rounded-2xl overflow-hidden snap-center relative">
        <div className="h-40 bg-zinc-900 border-b border-white/5 relative">
          {/* Placeholder for actual image */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30 font-display text-4xl text-white">
            {product.brand}
          </div>
          <span className="absolute top-2 left-2 bg-[#FF4D00] text-black text-[10px] font-bold px-2 py-0.5 rounded uppercase font-sans">
            Trending {product.category || 'Now'}
          </span>
        </div>
        <div className="p-4">
          <h3 className="font-display text-xl leading-none text-white truncate">{product.name}</h3>
          <p className="text-[#FF4D00] font-sans font-bold mt-1">₹{product.price}</p>
          
          <div className="mt-4 flex gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeSelect(size)}
                className="flex-1 bg-white/5 hover:bg-[#FF4D00] text-white/70 hover:text-white hover:font-bold text-xs py-2 rounded-lg transition-colors font-mono"
              >
                UK {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Vertical layout default
  return (
    <div className="w-full glass-panel rounded-2xl overflow-hidden relative">
      <div className="h-48 bg-zinc-900 border-b border-white/5 relative">
         {/* Placeholder for actual image */}
         <div className="absolute inset-0 flex items-center justify-center opacity-30 font-display text-4xl text-white group-hover:scale-105 transition-transform">
            {product.brand}
          </div>
      </div>
      <div className="p-4">
        <h3 className="font-display text-2xl leading-none text-white">{product.name}</h3>
        <p className="text-[#FF4D00] font-sans font-bold text-lg mt-1">₹{product.price}</p>
        
        <div className="mt-5 space-y-2">
          <p className="text-white/40 text-[10px] uppercase font-bold tracking-wider">Quick Add Size</p>
          <div className="flex gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeSelect(size)}
                className="flex-1 bg-white/10 hover:bg-[#FF4D00] text-white hover:text-black hover:font-bold py-2.5 rounded-lg transition-colors font-mono text-sm border border-white/5"
              >
                UK {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
