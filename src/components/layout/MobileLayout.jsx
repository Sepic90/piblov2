import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, User } from 'lucide-react';

export function MobileLayout({ children }) {
  const location = useLocation();

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link to={to} className="flex flex-col items-center justify-center w-full py-1">
        <div className={`p-1 rounded-full transition-colors ${isActive ? 'text-piblo-blue' : 'text-slate-400'}`}>
          <Icon size={24} />
        </div>
        <span className={`text-[10px] font-medium ${isActive ? 'text-piblo-blue' : 'text-slate-400'}`}>
          {label}
        </span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-10 flex justify-between items-center">
        <h1 className="font-bold text-lg text-slate-800">Piblo Go</h1>
        <div className="w-8 h-8 bg-piblo-blue rounded-full flex items-center justify-center text-white text-xs font-bold">
          AC
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 pb-safe pt-2 px-2 shadow-lg z-20">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <NavItem to="/app" icon={Home} label="Hjem" />
          
          {/* Action Button (Center) */}
          <Link to="/app/new" className="-mt-8">
            <div className="bg-piblo-blue text-white p-4 rounded-full shadow-lg shadow-blue-500/40 hover:scale-105 transition-transform">
              <PlusCircle size={28} />
            </div>
          </Link>

          <NavItem to="/app/profile" icon={User} label="Mig" />
        </div>
      </nav>
    </div>
  );
}