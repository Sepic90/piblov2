import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useProjects } from '@/features/projects/useProjects';
import { useToast } from '@/components/ui/ToastProvider';
import { MapPin, User, FileText, Check, ArrowRight, ArrowLeft } from 'lucide-react';

export function NewProjectModal({ isOpen, onClose }) {
  const { addProject } = useProjects();
  const { addToast } = useToast();
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    street: '',
    zip: '',
    city: '',
    customerName: '',
    customerEmail: '',
    customerPhone: ''
  });

  const handleNext = (e) => {
    e.preventDefault();
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // In case it's triggered by form submit on last step
    setIsSubmitting(true);

    const result = await addProject(formData);

    if (result.success) {
      addToast("Sag oprettet korrekt!", "success");
      setFormData({ 
        name: '', description: '', street: '', zip: '', city: '', 
        customerName: '', customerEmail: '', customerPhone: '' 
      });
      setStep(1); // Reset to start
      onClose();
    } else {
      addToast("Fejl ved oprettelse", "error");
    }
    setIsSubmitting(false);
  };

  // Steps Configuration
  const steps = [
    { id: 1, title: 'Sag & Adresse', icon: MapPin },
    { id: 2, title: 'Kontaktinfo', icon: User },
    { id: 3, title: 'Bekræftelse', icon: Check }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Opret Ny Sag">
      
      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-8 px-2">
        {steps.map((s, idx) => (
          <div key={s.id} className="flex flex-col items-center relative z-10">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
              step >= s.id ? 'bg-piblo-blue text-white' : 'bg-slate-100 text-slate-400'
            }`}>
              <s.icon size={14} />
            </div>
            <span className={`text-[10px] mt-1 font-medium ${step >= s.id ? 'text-piblo-blue' : 'text-slate-400'}`}>
              {s.title}
            </span>
          </div>
        ))}
        {/* Connecting Line */}
        <div className="absolute top-[88px] left-10 right-10 h-0.5 bg-slate-100 -z-0">
          <div 
            className="h-full bg-blue-100 transition-all duration-300" 
            style={{ width: `${((step - 1) / 2) * 100}%` }} 
          />
        </div>
      </div>

      <form onSubmit={step === 3 ? handleSubmit : handleNext} className="space-y-4">
        
        {/* STEP 1: PROJECT & ADDRESS */}
        {step === 1 && (
          <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
            <Input 
              label="Sagsnavn / Opgave" 
              placeholder="F.eks. Nyt Køkken - Hr. Jensen" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              autoFocus
            />
            
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase">Projektadresse</h3>
              <Input 
                label="Vejnavn og nummer" 
                placeholder="Strandvejen 14B" 
                value={formData.street}
                onChange={(e) => setFormData({...formData, street: e.target.value})}
                required
              />
              <div className="grid grid-cols-3 gap-3">
                <Input 
                  label="Postnr." 
                  placeholder="4000" 
                  value={formData.zip}
                  onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  required
                />
                <div className="col-span-2">
                  <Input 
                    label="By" 
                    placeholder="Roskilde" 
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: CUSTOMER INFO */}
        {step === 2 && (
          <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
            <Input 
              label="Kundenavn" 
              placeholder="F.eks. Anders Jensen" 
              value={formData.customerName}
              onChange={(e) => setFormData({...formData, customerName: e.target.value})}
              required
              autoFocus
            />
            
            <Input 
              label="Email" 
              type="email"
              placeholder="kunde@mail.dk" 
              value={formData.customerEmail}
              onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
            />

            <Input 
              label="Telefon" 
              type="tel"
              placeholder="20 30 40 50" 
              value={formData.customerPhone}
              onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
            />
          </div>
        )}

        {/* STEP 3: SUMMARY */}
        {step === 3 && (
          <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h3 className="text-sm font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">Opsummering</h3>
              
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div>
                  <p className="text-slate-500 text-xs">Opgave</p>
                  <p className="font-medium text-slate-800">{formData.name}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Kunde</p>
                  <p className="font-medium text-slate-800">{formData.customerName}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-500 text-xs">Adresse</p>
                  <p className="font-medium text-slate-800">{formData.street}, {formData.zip} {formData.city}</p>
                </div>
              </div>
            </div>
            <p className="text-center text-xs text-slate-400">Er alt korrekt?</p>
          </div>
        )}

        {/* NAVIGATION BUTTONS */}
        <div className="pt-4 flex justify-between border-t border-slate-100 mt-6">
          {step > 1 ? (
            <Button type="button" variant="ghost" onClick={handleBack}>
              <ArrowLeft size={16} /> Tilbage
            </Button>
          ) : (
             <Button type="button" variant="ghost" onClick={onClose}>Annuller</Button>
          )}

          {step < 3 ? (
            <Button type="submit">
              Næste <ArrowRight size={16} />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Opretter...' : 'Opret Sag'}
            </Button>
          )}
        </div>
      </form>
    </Modal>
  );
}