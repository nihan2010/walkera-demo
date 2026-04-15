import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Grid, ClipboardList, LayoutDashboard } from 'lucide-react';

const mobileNavItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Catalog', path: '/catalog', icon: Grid },
  { name: 'My Orders', path: '/orders', icon: ClipboardList },
  { name: 'Admin', path: '/admin-walkera', icon: LayoutDashboard },
];

export default function Navigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#050505]/90 backdrop-blur-xl border-t border-white/10 z-40 pb-safe">
      <div className="flex justify-around items-center h-16 w-full max-w-md mx-auto px-2">
        {mobileNavItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${
                isActive ? 'text-[#FF4D00]' : 'text-white/50 hover:text-white/80'
              }`
            }
          >
            <item.icon size={20} strokeWidth={2.5} />
            <span className="text-[10px] font-sans font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
