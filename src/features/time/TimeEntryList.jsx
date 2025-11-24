import React from 'react';
import { Clock, Check, X } from 'lucide-react';

export function TimeEntryList({ entries, employees, projects }) {
  if (entries.length === 0) {
    return <div className="p-12 text-center text-slate-400">Ingen timer registreret endnu.</div>;
  }

  // Helper to look up names since the TimeEntry only stores IDs
  const getEmployeeName = (id) => {
    const emp = employees.find(e => e.id === id);
    return emp ? emp.name : 'Ukendt';
  };

  const getProjectName = (id) => {
    const proj = projects.find(p => p.id === id);
    return proj ? `${proj.projectNumber} - ${proj.name}` : 'Ukendt Sag';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
            <th className="px-6 py-4">Dato</th>
            <th className="px-6 py-4">Medarbejder</th>
            <th className="px-6 py-4">Sag</th>
            <th className="px-6 py-4">Beskrivelse</th>
            <th className="px-6 py-4 text-center">Fakturerbar</th>
            <th className="px-6 py-4 text-right">Timer</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {entries.map((entry) => (
            <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                {entry.date}
              </td>
              <td className="px-6 py-4 text-sm font-medium text-slate-700">
                {getEmployeeName(entry.userId)}
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                {getProjectName(entry.projectId)}
              </td>
              <td className="px-6 py-4 text-sm text-slate-500 truncate max-w-xs">
                {entry.description}
              </td>
              <td className="px-6 py-4 text-center">
                {entry.isBillable ? (
                  <span className="inline-flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 rounded-full">
                    <Check size={14} />
                  </span>
                ) : (
                  <span className="inline-flex items-center justify-center w-6 h-6 bg-slate-100 text-slate-400 rounded-full">
                    <X size={14} />
                  </span>
                )}
              </td>
              <td className="px-6 py-4 text-right font-bold text-slate-800">
                {Number(entry.hours).toFixed(2)} t
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}