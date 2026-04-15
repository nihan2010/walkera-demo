import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navigation from './components/Navigation';
import CheckoutOverlay from './components/CheckoutOverlay';

// Pages
import Home from './pages/Home';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import Catalog from './pages/Catalog';

function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="bg-[#050505] min-h-screen font-sans text-white max-w-md mx-auto relative shadow-2xl overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/admin-walkera" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          
          <Navigation />
          <CheckoutOverlay />
        </div>
      </Router>
    </StoreProvider>
  );
}

export default App;
