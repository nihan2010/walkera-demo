import React from 'react';
import { useStore } from '../context/StoreContext';
import { Package, Clock, Truck, CheckCircle2, PhoneForwarded } from 'lucide-react';

const STATUS_FLOW = ['Pending', 'Forwarded', 'In Transit', 'Delivered'];

const getStatusIcon = (status) => {
  switch (status) {
    case 'Pending': return <Clock size={16} />;
    case 'Forwarded': return <PhoneForwarded size={16} />;
    case 'In Transit': return <Truck size={16} />;
    case 'Delivered': return <CheckCircle2 size={16} />;
    default: return <Clock size={16} />;
  }
};

export default function Orders() {
  const { orders } = useStore();

  return (
    <div className="pb-32 pt-6 px-4 min-h-screen">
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
        <div className="space-y-6">
          {orders.map((order) => {
            const currentIdx = STATUS_FLOW.indexOf(order.status);
            
            return (
              <div key={order.id} className="glass-panel p-5 rounded-2xl relative overflow-hidden bg-[#111]">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display text-2xl text-white leading-none">{order.item.name}</h3>
                    <p className="text-white/50 font-mono text-xs mt-1">ID: {order.id.slice(-6)} • UK {order.size}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#FF4D00] font-bold text-lg font-mono">₹{order.price * order.quantity}</p>
                  </div>
                </div>

                {/* Visual Timeline */}
                <div className="mt-6 border-t border-white/5 pt-6 pb-2">
                  <div className="relative flex justify-between items-center text-xs font-mono">
                    {/* Connecting Line */}
                    <div className="absolute top-4 left-4 right-4 h-[2px] bg-white/10 -z-10" />
                    
                    {STATUS_FLOW.map((step, idx) => {
                      const isActive = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;
                      
                      return (
                        <div key={step} className="flex flex-col items-center gap-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-500 ${
                            isActive ? (isCurrent ? 'bg-[#FF4D00] text-black shadow-[0_0_15px_rgba(255,77,0,0.5)]' : 'bg-white text-black') 
                                     : 'bg-zinc-800 text-white/30 border border-white/10'
                          }`}>
                            {getStatusIcon(step)}
                          </div>
                          <span className={`text-[10px] uppercase font-bold text-center w-16 leading-tight ${
                            isActive ? 'text-white' : 'text-white/30'
                          }`}>
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex gap-2">
                  <span className="text-[10px] text-white/40 font-mono">Placed on {new Date(order.date).toLocaleDateString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
