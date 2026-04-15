import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { generateDealerMessage, openWhatsApp } from '../utils/whatsapp';
import { Phone, Calculator, ArrowUpRight, Plus, Box, Trash2 } from 'lucide-react';

const STATUS_FLOW = ['Pending', 'Forwarded', 'In Transit', 'Delivered'];

export default function Admin() {
  const { 
    orders, updateOrderStatus, 
    inventory, addInventoryItem, removeInventoryItem,
    adminSettings, setAdminSettings 
  } = useStore();
  
  const [calc, setCalc] = useState({ dealerPrice: '', sellingPrice: '' });
  const [newItem, setNewItem] = useState({ name: '', brand: '', price: '', category: '' });

  const handleDealerPhoneChange = (e) => {
    setAdminSettings({ ...adminSettings, dealerPhone: e.target.value });
  };

  const forwardToDealer = (order) => {
    const encoded = generateDealerMessage(order);
    openWhatsApp(adminSettings.dealerPhone, encoded);
    updateOrderStatus(order.id, 'Forwarded');
  };

  const advanceOrderStatus = (order) => {
    const currentIndex = STATUS_FLOW.indexOf(order.status);
    if (currentIndex < STATUS_FLOW.length - 1) {
      updateOrderStatus(order.id, STATUS_FLOW[currentIndex + 1]);
    }
  };

  const handleAddSneaker = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;
    addInventoryItem({
      name: newItem.name,
      brand: newItem.brand || 'UNKNOWN',
      price: Number(newItem.price),
      category: newItem.category || 'General',
    });
    setNewItem({ name: '', brand: '', price: '', category: '' });
  };

  const profit = Number(calc.sellingPrice) - Number(calc.dealerPrice);
  const profitMargin = calc.sellingPrice ? ((profit / Number(calc.sellingPrice)) * 100).toFixed(1) : 0;

  return (
    <div className="pb-32 pt-6 px-4 min-h-screen">
      <header className="mb-8">
        <h1 className="font-display text-4xl text-[#FF4D00] tracking-wider">ADMIN SUITE</h1>
        <p className="text-white/50 font-sans text-sm mt-1">Walkera Operations Center</p>
      </header>

      {/* Inventory Management Section */}
      <section className="mb-8">
        <h2 className="font-display text-xl text-white mb-3 flex items-center gap-2">
          <Box size={18} /> Inventory Control
        </h2>
        <div className="glass-panel p-4 rounded-2xl mb-4">
          <form onSubmit={handleAddSneaker} className="space-y-3">
            <input 
              value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})}
              placeholder="Sneaker Name" className="w-full bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-sm outline-none" required
            />
            <div className="flex gap-2">
              <input 
                value={newItem.brand} onChange={e => setNewItem({...newItem, brand: e.target.value.toUpperCase()})}
                placeholder="Brand (NIKE)" className="w-1/3 bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-sm outline-none"
              />
              <input 
                value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})}
                placeholder="Category (Hype)" className="w-1/3 bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-sm outline-none"
              />
              <input 
                type="number" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})}
                placeholder="₹ Price" className="w-1/3 bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-sm outline-none" required
              />
            </div>
            <button type="submit" className="w-full bg-white/10 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-[#FF4D00] hover:text-black transition-colors">
              <Plus size={18} /> Add to Stock
            </button>
          </form>
        </div>

        {/* Current Inventory List (Small Preview) */}
        <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
          {inventory.map(item => (
            <div key={item.id} className="bg-white/5 border border-white/5 rounded-xl p-3 flex justify-between items-center text-sm">
              <div>
                <span className="font-display tracking-wider text-white">{item.name}</span>
                <span className="text-[#FF4D00] ml-2 font-mono">₹{item.price}</span>
              </div>
              <button onClick={() => removeInventoryItem(item.id)} className="text-white/30 hover:text-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Settings Section */}
      <section className="mb-8">
        <h2 className="font-display text-xl text-white mb-3 flex items-center gap-2">
          <Phone size={18} /> Dealer Config
        </h2>
        <div className="glass-panel p-4 rounded-2xl">
          <label className="text-xs uppercase tracking-wider text-white/50 font-bold mb-2 block">
            Dealer WhatsApp Number
          </label>
          <input 
            type="tel" 
            value={adminSettings.dealerPhone} 
            onChange={handleDealerPhoneChange}
            className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none font-mono text-sm"
          />
        </div>
      </section>

      {/* Profit Calculator */}
      <section className="mb-8">
        <h2 className="font-display text-xl text-white mb-3 flex items-center gap-2">
          <Calculator size={18} /> Profit Calc
        </h2>
        <div className="glass-panel p-4 rounded-2xl space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-xs uppercase tracking-wider text-white/50 font-bold mb-2 block">Dealer Price</label>
              <input 
                type="number" 
                value={calc.dealerPrice}
                onChange={(e) => setCalc({ ...calc, dealerPrice: e.target.value })}
                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-white/30 outline-none font-mono text-sm"
                placeholder="₹"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs uppercase tracking-wider text-white/50 font-bold mb-2 block">Selling Price</label>
              <input 
                type="number" 
                value={calc.sellingPrice}
                onChange={(e) => setCalc({ ...calc, sellingPrice: e.target.value })}
                className="w-full bg-black border border-white/10 p-3 rounded-xl text-white focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none font-mono text-sm"
                placeholder="₹"
              />
            </div>
          </div>
          
          <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex justify-between items-center">
            <span className="text-white/50 font-sans text-sm">Predicted Margin</span>
            <div className="text-right">
              <div className={`font-display text-2xl ${profit > 0 ? 'text-green-500' : 'text-white'}`}>
                ₹{profit > 0 ? profit : 0}
              </div>
              <div className="text-xs font-mono text-white/40">{profit > 0 ? profitMargin : 0}% margin</div>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics / Queue Management */}
      <section>
        <h2 className="font-display text-xl text-white mb-3">Order Logistics Queue</h2>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="glass-panel p-4 rounded-2xl">
              <div className="flex justify-between mb-2">
                <span className="font-mono text-xs text-white/50">ID: {order.id.slice(-6)}</span>
                <span className={`text-[10px] font-bold uppercase py-0.5 px-2 rounded 
                  ${order.status === 'Delivered' ? 'bg-green-500/20 text-green-500' : 
                    order.status === 'In Transit' ? 'bg-blue-500/20 text-blue-500' : 'bg-yellow-500/20 text-yellow-500'}`}
                >
                  {order.status}
                </span>
              </div>
              
              <h3 className="font-display text-lg text-white leading-none">{order.item.name}</h3>
              <p className="text-xs text-white/70 font-mono mt-1 mb-4">
                UK {order.size} | {order.customerDetails.name}
              </p>

              {order.status === 'Pending' ? (
                <button 
                  onClick={() => forwardToDealer(order)}
                  className="w-full bg-[#FF4D00] text-black font-bold uppercase py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-orange-600 transition-colors text-sm"
                >
                  Forward to Dealer <ArrowUpRight size={16} />
                </button>
              ) : order.status !== 'Delivered' ? (
                <button 
                  onClick={() => advanceOrderStatus(order)}
                  className="w-full bg-white/10 text-white font-bold uppercase py-3 rounded-xl hover:bg-white/20 transition-colors text-sm border border-white/5"
                >
                  Advance to '{STATUS_FLOW[STATUS_FLOW.indexOf(order.status) + 1]}'
                </button>
              ) : (
                <div className="w-full bg-green-500/10 text-green-500 font-bold uppercase py-3 rounded-xl flex justify-center items-center gap-2 border border-green-500/20 text-sm">
                  Fulfilled
                </div>
              )}
            </div>
          ))}
          {orders.length === 0 && (
             <div className="text-center py-10 text-white/30 font-sans text-sm border border-dashed border-white/10 rounded-2xl">
               No active orders.
             </div>
          )}
        </div>
      </section>
    </div>
  );
}
