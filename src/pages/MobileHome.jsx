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
        <Link to="/app/new-expense" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center gap-3 active:scale-95 transition-transform">
          <div className="bg-blue-100 text-piblo-blue p-3 rounded-xl">
            <Camera size={32} />
          </div>
          <span className="font-semibold text-slate-700">Ny Udgift</span>
        </Link>

        {/* Updated Link for Mileage */}
        <Link to="/app/new-mileage" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center gap-3 active:scale-95 transition-transform">
          <div className="bg-green-100 text-green-600 p-3 rounded-xl">
            <MapPin size={32} />
          </div>
          <span className="font-semibold text-slate-700">Kørsel</span>
        </Link>
      </div>

      {/* Today's Tasks */}
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-3">I dag</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">7.5 timer registreret</h3>
              <p className="text-sm text-slate-500">Sag: 2025-0023 (Hr. Jensen)</p>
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