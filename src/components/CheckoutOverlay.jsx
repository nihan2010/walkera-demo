import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { X, CheckCircle, Copy, Search, ArrowRight, ShieldCheck } from 'lucide-react';
import { generateCustomerMessage, openWhatsApp } from '../utils/whatsapp';

export default function CheckoutOverlay() {
  const { cart, isCheckoutOpen, closeCheckout, addOrder } = useStore();
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState({
    name: '',
    phone: '',
    address: '',
    landmark: '',
    pincode: ''
  });
  
  if (!cart) return null;

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleInputChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const submitOrder = () => {
    const orderData = {
      item: cart.item,
      size: cart.size,
      quantity: cart.quantity,
      customerDetails: details,
      price: cart.item.price
    };
    
    // 1. Add order to internal history
    addOrder(orderData);
    
    // 2. Open WhatsApp for the user to send the payload to Owner
    // Walkera Demo number (fallback)
    const encoded = generateCustomerMessage(orderData);
    openWhatsApp('9946722232', encoded);
    
    closeCheckout();
    setStep(1);
  };

  const copyUPI = () => {
    navigator.clipboard.writeText('walkera@ybl');
    alert('UPI ID Copied!');
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { closeCheckout(); setStep(1); }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed bottom-0 left-0 right-0 h-[85vh] bg-[#111] rounded-t-3xl z-50 overflow-hidden flex flex-col border-t border-white/10"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-white/10">
              <h2 className="font-display text-2xl text-white">Checkout</h2>
              <button onClick={() => { closeCheckout(); setStep(1); }} className="p-2 bg-white/5 rounded-full text-white/50 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              
              {/* Step 1: Confirm Details */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="w-20 h-20 bg-zinc-900 rounded-xl flex items-center justify-center font-display text-white/30 text-xl">
                      IMG
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-white">{cart.item.name}</h3>
                      <p className="text-[#FF4D00] font-bold font-sans">₹{cart.item.price}</p>
                      <p className="text-white/50 text-sm font-mono mt-1">Size: UK {cart.size}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={nextStep}
                    className="w-full bg-[#FF4D00] text-black font-bold uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors"
                  >
                    Continue to Address <ArrowRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 2: Customer Detail Form */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-3 font-mono">
                    <input name="name" value={details.name} onChange={handleInputChange} placeholder="Full Name" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl text-white placeholder-white/30 focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none" />
                    <input name="phone" value={details.phone} onChange={handleInputChange} placeholder="10-Digit Phone" type="tel" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl text-white placeholder-white/30 focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none" />
                    <textarea name="address" value={details.address} onChange={handleInputChange} placeholder="Full House Address" rows="3" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl text-white placeholder-white/30 focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none" />
                    <div className="flex gap-3">
                      <input name="landmark" value={details.landmark} onChange={handleInputChange} placeholder="Landmark" className="w-1/2 bg-white/5 border border-white/10 p-3 rounded-xl text-white placeholder-white/30 focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none" />
                      <input name="pincode" value={details.pincode} onChange={handleInputChange} placeholder="Pincode" type="number" className="w-1/2 bg-white/5 border border-white/10 p-3 rounded-xl text-white placeholder-white/30 focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] outline-none" />
                    </div>
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <button onClick={prevStep} className="w-1/3 bg-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/20">Back</button>
                    <button onClick={nextStep} className="w-2/3 bg-[#FF4D00] text-black font-bold uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600">
                      Payment <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Payment Portal Mock */}
              {step === 3 && (
                <div className="space-y-6 text-center">
                  <div className="bg-[#1A1A1A] p-6 rounded-2xl border border-white/5 space-y-4">
                    <ShieldCheck size={48} className="text-[#FF4D00] mx-auto" />
                    <h3 className="font-display text-2xl text-white">Trust & Pay</h3>
                    <p className="text-white/50 text-sm font-sans px-4">Pay securely using UPI. Upload screenshot on WhatsApp in the next step.</p>
                    
                    <div className="bg-black p-4 rounded-xl flex justify-between items-center border border-white/10">
                      <span className="font-mono text-white/80">walkera@ybl</span>
                      <button onClick={copyUPI} className="p-2 bg-[#FF4D00]/10 text-[#FF4D00] rounded-lg">
                        <Copy size={18} />
                      </button>
                    </div>
                    <div className="pt-2 text-white/40 text-xs uppercase tracking-wider">
                      (Total: ₹{cart.item.price * cart.quantity})
                    </div>
                  </div>

                  <button 
                    onClick={submitOrder}
                    className="w-full bg-[#25D366] text-black font-bold uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition-colors"
                  >
                    Confirm & WhatsApp <CheckCircle size={18} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
