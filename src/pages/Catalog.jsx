import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Search, Filter } from 'lucide-react';

export default function Catalog() {
  const { inventory } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeBrand, setActiveBrand] = useState('ALL');

  // Extract unique brands dynamically from inventory
  const brands = ['ALL', ...Array.from(new Set(inventory.map(i => i.brand)))];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = activeBrand === 'ALL' || item.brand === activeBrand;
    return matchesSearch && matchesBrand;
  });

  return (
    <div className="pb-24 pt-6 px-4 min-h-screen">
      <header className="mb-6">
        <h1 className="font-display text-4xl text-white tracking-wider">Catalog</h1>
      </header>

      {/* Advanced Search & Filter Bar */}
      <div className="sticky top-4 z-30 mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search sneakers..."
            className="w-full bg-[#1A1A1A] border border-white/10 p-4 pl-12 rounded-2xl text-white focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none font-sans"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
        </div>

        {/* Dynamic Brand Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {brands.map(brand => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={`flex-none px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                activeBrand === brand 
                  ? 'bg-[#FF4D00] text-black' 
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Framer Motion Grid */}
      <motion.div layout className="grid grid-cols-1 gap-6">
        <AnimatePresence>
          {filteredInventory.map(product => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <ProductCard product={product} layout="vertical" />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredInventory.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-20 opacity-50"
          >
            <Filter size={48} className="mx-auto mb-4 text-white/30" />
            <h3 className="font-display text-2xl text-white">No Pairs Found</h3>
            <p className="font-sans text-sm mt-2">Try adjusting your filters or search.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
