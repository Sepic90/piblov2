import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Calculator, FileText, Settings, LogOut, Clock } from 'lucide-react'; // Added Clock
import { useAuth } from '@/features/auth/useAuth';

export function AppLayout({ children }) {
  const { logout, user } = useAuth();
  const location = useLocation();

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
          isActive 
            ? 'bg-piblo-blue text-white shadow-lg shadow-blue-500/30' 
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 fixed h-full z-10 hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-piblo-blue">Piblo</h1>
          <p className="text-xs text-slate-400">Administration</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <NavItem to="/" icon={LayoutDashboard} label="Overblik" />
          <NavItem to="/projects" icon={FileText} label="Sager" />
          <NavItem to="/time" icon={Clock} label="Timeregistrering" /> {/* NEW */}
          <NavItem to="/expenses" icon={Calculator} label="Udgifter" />
          <NavItem to="/employees" icon={Users} label="Medarbejdere" />
          <NavItem to="/settings" icon={Settings} label="Indstillinger" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="px-4 py-2 mb-2">
            <p className="text-sm font-medium text-slate-900 truncate">{user?.email}</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg w-full transition-colors text-sm"
          >
            <LogOut size={18} />
            Log ud
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}