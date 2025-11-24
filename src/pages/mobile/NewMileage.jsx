import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/useAuth';
import { useProjects } from '@/features/projects/useProjects';
import { useMileage } from '@/features/mileage/useMileage';
import { useToast } from '@/components/ui/ToastProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';
import { ArrowLeft, Car, ArrowRightLeft } from 'lucide-react';

export default function NewMileage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { projects } = useProjects();
  const { addMileage, saving } = useMileage();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    projectId: '',
    fromAddress: 'Hjem / Firma',
    toAddress: '',
    distance: '',
    isRoundTrip: false,
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.projectId) {
      addToast("Vælg venligst en sag", "error");
      return;
    }

    const result = await addMileage({ ...formData, userId: user.uid });
    
    if (result.success) {
      addToast("Kørsel registreret!", "success");
      navigate('/app');
    } else {
      addToast("Kunne ikke gemme kørsel", "error");
    }
  };

  const handleProjectChange = (e) => {
    const pId = e.target.value;
    const project = projects.find(p => p.id === pId);
    
    setFormData(prev => ({
      ...prev,
      projectId: pId,
      toAddress: project ? project.address : '' 
    }));
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 border-b border-slate-200 flex items-center gap-3 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-slate-800">Registrer Kørsel</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">Vælg Sag</label>
          <select 
            className="px-3 py-3 rounded-xl border border-slate-300 bg-white"
            value={formData.projectId}
            onChange={handleProjectChange}
            required
          >
            <option value="">-- Vælg Sag --</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.projectNumber} - {p.name}</option>
            ))}
          </select>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
          <Input 
            label="Fra" 
            value={formData.fromAddress}
            onChange={(e) => setFormData({...formData, fromAddress: e.target.value})}
            placeholder="Startadresse"
          />
          <div className="flex justify-center -my-2 relative z-10">
            <div className="bg-slate-100 p-2 rounded-full text-slate-400">
              <Car size={20} />
            </div>
          </div>
          <Input 
            label="Til" 
            value={formData.toAddress}
            onChange={(e) => setFormData({...formData, toAddress: e.target.value})}
            placeholder="Projektadresse"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input 
            label="Afstand (km)" 
            type="number" 
            step="0.1"
            value={formData.distance}
            onChange={(e) => setFormData({...formData, distance: e.target.value})}
            required
          />
          <Input 
            label="Dato" 
            type="date" 
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            required
          />
        </div>

        <div 
          onClick={() => setFormData(prev => ({ ...prev, isRoundTrip: !prev.isRoundTrip }))}
          className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-colors ${
            formData.isRoundTrip 
              ? 'bg-blue-50 border-blue-200' 
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${formData.isRoundTrip ? 'bg-blue-200 text-blue-700' : 'bg-slate-100 text-slate-400'}`}>
              <ArrowRightLeft size={24} />
            </div>
            <div>
              <p className={`font-semibold ${formData.isRoundTrip ? 'text-blue-900' : 'text-slate-700'}`}>Tur / Retur</p>
              <p className="text-xs text-slate-500">Ganger automatisk km med 2</p>
            </div>
          </div>
          <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${formData.isRoundTrip ? 'bg-blue-500 border-blue-500' : 'border-slate-300'}`}>
            {formData.isRoundTrip && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
          </div>
        </div>

        <Button 
          type="submit" 
          className="w-full h-12 text-lg mt-4 shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
          disabled={saving}
        >
          {saving ? (
             <>
               <Spinner size="sm" className="border-t-white border-white/20" />
               <span>Gemmer...</span>
             </>
          ) : 'Gem Kørsel'}
        </Button>
      </form>
    </div>
  );
}