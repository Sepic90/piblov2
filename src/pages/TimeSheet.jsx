import React from 'react';
import { useTimeEntries } from '@/features/time/useTimeEntries';
import { useEmployees } from '@/features/employees/useEmployees';
import { useProjects } from '@/features/projects/useProjects';
import { TimeEntryList } from '@/features/time/TimeEntryList';
import { Clock, Download, Check } from 'lucide-react'; // Added Check here
import { Button } from '@/components/ui/Button';

export default function TimeSheet() {
  const { entries, loading: timeLoading } = useTimeEntries();
  const { employees, loading: empLoading } = useEmployees();
  const { projects, loading: projLoading } = useProjects();

  const isLoading = timeLoading || empLoading || projLoading;

  // Simple calculation of total hours
  const totalHours = entries.reduce((sum, e) => sum + Number(e.hours), 0);
  const billableHours = entries
    .filter(e => e.isBillable)
    .reduce((sum, e) => sum + Number(e.hours), 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Timeregistrering</h1>
          <p className="text-slate-500">Se alle timer registreret af dine medarbejdere</p>
        </div>
        <Button variant="secondary" onClick={() => alert("Eksport kommer i næste version (CSV/PDF)")}>
          <Download size={20} />
          Eksporter
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-piblo-blue rounded-lg">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Timer i alt</p>
            <p className="text-2xl font-bold text-slate-800">{totalHours.toFixed(1)}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <Check size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Fakturerbare timer</p>
            <p className="text-2xl font-bold text-slate-800">{billableHours.toFixed(1)}</p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-slate-400">Indlæser data...</div>
      ) : (
        <TimeEntryList 
          entries={entries} 
          employees={employees} 
          projects={projects} 
        />
      )}
    </div>
  );
}