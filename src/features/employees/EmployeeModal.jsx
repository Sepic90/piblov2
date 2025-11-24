import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useEmployees } from '@/features/employees/useEmployees';
import { useToast } from '@/components/ui/ToastProvider';

export function EmployeeModal({ isOpen, onClose, employeeToEdit = null }) {
  const { addEmployee, updateEmployee } = useEmployees();
  const { addToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialState = {
    name: '',
    email: '',
    phone: '',
    role: 'Svend',
    costPrice: '', // Kostpris (Løn + sociale omkostninger)
    salesPrice: '' // Salgspris (Hvad kunden faktureres)
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (employeeToEdit) {
      setFormData(employeeToEdit);
    } else {
      setFormData(initialState);
    }
  }, [employeeToEdit, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    let result;
    if (employeeToEdit) {
      result = await updateEmployee(employeeToEdit.id, formData);
    } else {
      result = await addEmployee(formData);
    }

    if (result.success) {
      addToast(employeeToEdit ? "Opdateret!" : "Medarbejder oprettet!", "success");
      onClose();
    } else {
      addToast("Fejl. Prøv igen.", "error");
    }
    setIsSubmitting(false);
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={employeeToEdit ? "Rediger Medarbejder" : "Ny Medarbejder"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Navn" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Input 
            label="Email" 
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <Input 
            label="Telefon" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">Rolle</label>
          <select 
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="Svend">Svend</option>
            <option value="Lærling">Lærling</option>
            <option value="Mester">Mester</option>
            <option value="Kontor">Kontor</option>
          </select>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase">Priser (DKK / Time)</h3>
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Kostpris" 
              type="number"
              placeholder="250"
              value={formData.costPrice}
              onChange={(e) => setFormData({...formData, costPrice: e.target.value})}
            />
            <Input 
              label="Salgspris (Eksl. moms)" 
              type="number"
              placeholder="550"
              value={formData.salesPrice}
              onChange={(e) => setFormData({...formData, salesPrice: e.target.value})}
              required
            />
          </div>
          <p className="text-[10px] text-slate-400">Bruges til automatisk beregning af dækningsbidrag på sager.</p>
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>Annuller</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Gemmer...' : 'Gem'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}