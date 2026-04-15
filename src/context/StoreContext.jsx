import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

const defaultInventory = [
  { id: '1', name: 'Air Jordan 1 Retro High', brand: 'NIKE', price: 12000, category: 'Hype' },
  { id: '2', name: 'Yeezy Boost 350 V2', brand: 'ADIDAS', price: 9500, category: 'Runner' },
  { id: '3', name: 'Dunk Low Panda', brand: 'NIKE', price: 8000, category: 'Classic' },
  { id: '4', name: 'New Balance 550', brand: 'NB', price: 10500, category: 'Classic' },
  { id: '5', name: 'Air Max 95 OG', brand: 'NIKE', price: 11000, category: 'Runner' },
  { id: '6', name: 'Vans Old Skool', brand: 'VANS', price: 4500, category: 'Skate' },
  { id: '7', name: 'Forum Low', brand: 'ADIDAS', price: 7500, category: 'Classic' },
];

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState(null); // { item, size, quantity }
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Inventory
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('walkera_inventory');
    return saved ? JSON.parse(saved) : defaultInventory;
  });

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
    localStorage.setItem('walkera_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('walkera_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('walkera_adminSettings', JSON.stringify(adminSettings));
  }, [adminSettings]);

  // Inventory actions
  const addInventoryItem = (item) => {
    setInventory([{ ...item, id: Date.now().toString() }, ...inventory]);
  };
  const removeInventoryItem = (id) => {
    setInventory(inventory.filter(i => i.id !== id));
  };

  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'Pending'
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
      inventory, addInventoryItem, removeInventoryItem,
      orders, addOrder, updateOrderStatus,
      adminSettings, setAdminSettings,
      openCheckout, closeCheckout
    }}>
      {children}
    </StoreContext.Provider>
  );
};
