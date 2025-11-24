import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/useAuth';
import { useProjects } from '@/features/projects/useProjects';
import { useExpenses } from '@/features/expenses/useExpenses';
import { useToast } from '@/components/ui/ToastProvider'; // Import Hook
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner'; // Import Spinner
import { Camera, ArrowLeft } from 'lucide-react';

export default function NewExpense() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { projects } = useProjects();
  const { addExpense, uploading } = useExpenses();
  const { addToast } = useToast(); // Hook usage

  const [formData, setFormData] = useState({
    projectId: '',
    description: '',
    supplier: '',
    price: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.projectId) {
      addToast("Vælg venligst en sag", "error");
      return;
    }

    const result = await addExpense({ ...formData, userId: user.uid }, image);
    
    if (result.success) {
      addToast("Udgift gemt korrekt!", "success");
      navigate('/app');
    } else {
      addToast("Der opstod en fejl. Prøv igen.", "error");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 border-b border-slate-200 flex items-center gap-3 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-slate-800">Ny Udgift</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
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

        <div className="flex flex-col gap-2">
           <label className="text-sm font-medium text-slate-700">Kvittering</label>
           <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl bg-white cursor-pointer active:bg-slate-50">
             {preview ? (
               <img src={preview} className="h-full w-full object-contain rounded-xl" />
             ) : (
               <div className="flex flex-col items-center text-slate-400">
                 <Camera size={32} />
                 <span className="text-xs mt-1">Tryk for at tage billede</span>
               </div>
             )}
             <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageChange} />
           </label>
        </div>

        <Input 
          label="Beskrivelse" 
          placeholder="F.eks. Skruer og beslag" 
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Input 
            label="Beløb (DKK)" 
            type="number" 
            placeholder="0.00" 
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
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

        <Input 
          label="Leverandør (Valgfri)" 
          placeholder="F.eks. Stark" 
          value={formData.supplier}
          onChange={(e) => setFormData({...formData, supplier: e.target.value})}
        />

        <Button 
          type="submit" 
          className="w-full h-12 text-lg mt-4 shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
          disabled={uploading}
        >
          {uploading ? (
            <>
              <Spinner size="sm" className="border-t-white border-white/20" />
              <span>Gemmer...</span>
            </>
          ) : 'Gem Udgift'}
        </Button>
      </form>
    </div>
  );
}