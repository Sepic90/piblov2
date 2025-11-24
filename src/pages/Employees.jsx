import React, { useState } from 'react';
import { useEmployees } from '@/features/employees/useEmployees';
import { Button } from '@/components/ui/Button';
import { EmployeeModal } from '@/features/employees/EmployeeModal';
import { Plus, Edit2, Trash2, User, Phone, Mail } from 'lucide-react';

export default function Employees() {
  const { employees, loading, deleteEmployee } = useEmployees();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setEditingEmployee(null);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Medarbejdere</h1>
          <p className="text-slate-500">Administrer dit team og deres timepriser</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          Ny Medarbejder
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Indlæser...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((emp) => (
            <div key={emp.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 group hover:border-piblo-blue transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-blue-50 text-piblo-blue rounded-full flex items-center justify-center font-bold text-xl">
                  {emp.name.charAt(0)}
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(emp)} className="p-2 text-slate-400 hover:text-piblo-blue hover:bg-blue-50 rounded-lg">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => deleteEmployee(emp.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <h3 className="font-bold text-lg text-slate-800 mb-1">{emp.name}</h3>
              <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium mb-4">
                {emp.role}
              </span>

              <div className="space-y-2 text-sm text-slate-500 mb-6">
                <div className="flex items-center gap-2">
                  <Mail size={14} /> {emp.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} /> {emp.phone || '-'}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="text-xs">
                  <span className="text-slate-400 block">Salgspris</span>
                  <span className="font-bold text-slate-700">{emp.salesPrice} kr/t</span>
                </div>
                <div className="text-xs text-right">
                  <span className="text-slate-400 block">Kostpris</span>
                  <span className="font-medium text-slate-600">{emp.costPrice || '-'} kr/t</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <EmployeeModal 
        isOpen={isModalOpen} 
        onClose={handleClose}
        employeeToEdit={editingEmployee}
      />
    </div>
  );
}