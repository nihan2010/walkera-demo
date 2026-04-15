import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState(null); // { item, size, quantity }
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Orders history
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('walkera_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Admin settings
  const [adminSettings, setAdminSettings] = useState(() => {
    const saved = localStorage.getItem('walkera_adminSettings');
    return saved ? JSON.parse(saved) : { dealerPhone: '9946722232' };
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('walkera_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('walkera_adminSettings', JSON.stringify(adminSettings));
  }, [adminSettings]);

  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'Pending Forward'
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const openCheckout = (item, size) => {
    setCart({ item, size, quantity: 1 });
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setCart(null);
    setIsCheckoutOpen(false);
  };

  return (
    <StoreContext.Provider value={{
      cart, setCart,
      isCheckoutOpen, setIsCheckoutOpen,
      orders, addOrder, updateOrderStatus,
      adminSettings, setAdminSettings,
      openCheckout, closeCheckout
    }}>
      {children}
    </StoreContext.Provider>
  );
};
