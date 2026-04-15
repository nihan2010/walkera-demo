import React from 'react';
import { useStore } from '../context/StoreContext';
import { Package } from 'lucide-react';

export default function Orders() {
  const { orders } = useStore();

  return (
    <div className="pb-24 pt-6 px-4 min-h-screen">
      <header className="mb-8">
        <h1 className="font-display text-4xl text-white tracking-wider">My Orders</h1>
        <p className="text-white/50 font-sans text-sm mt-1">Track your pending and past orders.</p>
      </header>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
          <Package size={48} className="mb-4 text-white/40" />
          <h3 className="font-display text-2xl text-white">No Orders Yet</h3>
          <p className="font-sans text-sm mt-2">Your sneaker collection starts here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="glass-panel p-4 rounded-2xl relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-2 h-full ${order.status === 'Pending Forward' ? 'bg-yellow-500' : 'bg-green-500'}`} />
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-display text-xl text-white leading-none">{order.item.name}</h3>
                  <p className="text-white/50 font-mono text-xs mt-1">ID: {order.id.slice(-6)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#FF4D00] font-bold">₹{order.price * order.quantity}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4 py-3 border-y border-white/5 font-mono text-xs text-white/70">
                <div>
                  <span className="block text-white/30 uppercase mb-1">Details</span>
                  UK {order.size} / Qty: {order.quantity}
                </div>
                <div>
                  <span className="block text-white/30 uppercase mb-1">Status</span>
                  <span className={`${order.status === 'Pending Forward' ? 'text-yellow-500' : 'text-green-500'}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-[10px] text-white/40 font-mono">Placed on {new Date(order.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
