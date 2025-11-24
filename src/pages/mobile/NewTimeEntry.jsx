import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/useAuth';
import { useProjects } from '@/features/projects/useProjects';
import { useTime } from '@/features/time/useTime';
import { useToast } from '@/components/ui/ToastProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';
import { ArrowLeft, Clock, Check, X } from 'lucide-react';

export default function NewTimeEntry() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { projects } = useProjects();
  const { addTimeEntry, saving } = useTime();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    projectId: '',
    hours: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    isBillable: true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.projectId) {
      addToast("Vælg venligst en sag", "error");
      return;
    }

    const result = await addTimeEntry({ ...formData, userId: user.uid });
    
    if (result.success) {
      addToast("Timer registreret!", "success");
      navigate('/app');
    } else {
      addToast("Kunne ikke gemme timer", "error");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 border-b border-slate-200 flex items-center gap-3 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-slate-800">Registrer Tid</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        
        {/* Project Selector */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">Vælg Sag</label>
          <select 
            className="px-3 py-3 rounded-xl border border-slate-300 bg-white"
            value={formData.projectId}
            onChange={(e) => setFormData({...formData, projectId: e.target.value})}
            required
          >
            <option value="">-- Vælg Sag --</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.projectNumber} - {p.name}</option>
            ))}
          </select>
        </div>

        {/* Hours & Date */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <Input 
              label="Antal Timer" 
              type="number" 
              step="0.25"
              placeholder="7.5"
              value={formData.hours}
              onChange={(e) => setFormData({...formData, hours: e.target.value})}
              required
            />
             <div className="absolute right-3 top-[34px] text-slate-400 pointer-events-none">
               <Clock size={18} />
             </div>
          </div>
          <Input 
            label="Dato" 
            type="date" 
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            required
          />
        </div>

        {/* Description */}
        <Input 
          label="Beskrivelse" 
          placeholder="Hvad har du lavet?" 
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required
        />

        {/* Billable Toggle */}
        <div 
          onClick={() => setFormData(prev => ({ ...prev, isBillable: !prev.isBillable }))}
          className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-colors ${
            formData.isBillable 
              ? 'bg-green-50 border-green-200' 
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${formData.isBillable ? 'bg-green-200 text-green-700' : 'bg-slate-200 text-slate-400'}`}>
              {formData.isBillable ? <Check size={24} /> : <X size={24} />}
            </div>
            <div>
              <p className={`font-semibold ${formData.isBillable ? 'text-green-900' : 'text-slate-700'}`}>
                {formData.isBillable ? 'Fakturerbar tid' : 'Ikke fakturerbar'}
              </p>
              <p className="text-xs text-slate-500">Skal kunden betale for dette?</p>
            </div>
          </div>
          <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${formData.isBillable ? 'bg-green-500 border-green-500' : 'border-slate-300'}`}>
            {formData.isBillable && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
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
          ) : 'Gem Timer'}
        </Button>
      </form>
    </div>
  );
}