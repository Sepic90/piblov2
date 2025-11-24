import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/useAuth';

export default function MobileHome() {
  const { logout, switchRole } = useAuth();

  return (
    <div className="space-y-6">
      
      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Expense */}
        <Link to="/app/new-expense" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center gap-3 active:scale-95 transition-transform">
          <div className="bg-blue-100 text-piblo-blue p-3 rounded-xl">
            <Camera size={32} />
          </div>
          <span className="font-semibold text-slate-700">Ny Udgift</span>
        </Link>

        {/* Mileage */}
        <Link to="/app/new-mileage" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center gap-3 active:scale-95 transition-transform">
          <div className="bg-green-100 text-green-600 p-3 rounded-xl">
            <MapPin size={32} />
          </div>
          <span className="font-semibold text-slate-700">Kørsel</span>
        </Link>

        {/* NEW: Time Registration */}
        <Link to="/app/new-time" className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-row items-center justify-center gap-4 active:scale-95 transition-transform">
          <div className="bg-amber-100 text-amber-600 p-3 rounded-xl">
            <Clock size={32} />
          </div>
          <div className="text-left">
             <span className="block font-semibold text-slate-700 text-lg">Registrer Tid</span>
             <span className="text-xs text-slate-400">Timer & Sager</span>
          </div>
        </Link>
      </div>

      {/* Today's Tasks (Placeholder Logic) */}
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-3">I dag</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Ingen timer i dag</h3>
              <p className="text-sm text-slate-500">Registrer din første opgave</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dev Tools */}
      <div className="pt-8 border-t border-slate-200 mt-8">
        <p className="text-xs text-center text-slate-400 mb-4">Udviklerværktøjer</p>
        <Button variant="secondary" onClick={() => switchRole('admin')} className="w-full mb-2">
          Skift til Kontor-visning
        </Button>
        <Button variant="ghost" onClick={logout} className="w-full">
          Log ud
        </Button>
      </div>
    </div>
  );
}