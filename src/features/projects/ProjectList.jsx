import React from 'react';
import { MapPin, User, ChevronRight, Phone, Mail } from 'lucide-react';

export function ProjectList({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="text-center p-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
        <p className="text-slate-500">Ingen sager fundet. Opret din første sag!</p>
      </div>
    );
  }

  // Helper to format address nicely
  const getAddressString = (p) => {
    // If we have the new split format
    if (p.street) return `${p.street}, ${p.zip} ${p.city}`;
    // Fallback for old data
    return p.address || "Ingen adresse";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
              <th className="px-6 py-4">Sagsnr.</th>
              <th className="px-6 py-4">Sagsnavn & Adresse</th>
              <th className="px-6 py-4">Kunde</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map((project) => (
              <tr 
                key={project.id} 
                className="hover:bg-slate-50 transition-colors cursor-pointer group"
                onClick={() => alert("Vi bygger 'Sag Detaljer' i næste trin!")}
              >
                <td className="px-6 py-4 font-mono text-sm text-slate-500 align-top pt-5">
                  {project.projectNumber}
                </td>
                <td className="px-6 py-4 align-top">
                  <p className="font-semibold text-slate-800 text-base">{project.name}</p>
                  
                  {/* Google Maps Link */}
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getAddressString(project))}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-500 mt-1 hover:text-piblo-blue hover:underline transition-colors p-1 -ml-1 rounded"
                    onClick={(e) => e.stopPropagation()} // Don't trigger row click
                  >
                    <MapPin size={14} className="text-piblo-blue" />
                    {getAddressString(project)}
                  </a>
                </td>
                <td className="px-6 py-4 align-top">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <User size={14} className="text-slate-400" />
                      {project.customerName}
                    </div>
                    {project.customerPhone && (
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Phone size={12} /> {project.customerPhone}
                      </div>
                    )}
                    {project.customerEmail && (
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Mail size={12} /> {project.customerEmail}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 align-top pt-5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                    {project.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right align-middle">
                  <ChevronRight size={20} className="text-slate-300 group-hover:text-piblo-blue transition-colors" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}