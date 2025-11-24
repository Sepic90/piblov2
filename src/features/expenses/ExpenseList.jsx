import React from 'react';
import { Image, ExternalLink } from 'lucide-react';

export function ExpenseList({ expenses }) {
  if (expenses.length === 0) return <div className="text-slate-400 text-sm p-4">Ingen udgifter registreret endnu.</div>;

  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="text-xs text-slate-500 border-b border-slate-100">
          <th className="py-2">Dato</th>
          <th className="py-2">Beskrivelse</th>
          <th className="py-2">Leverandør</th>
          <th className="py-2 text-right">Beløb</th>
          <th className="py-2 text-center">Bilag</th>
        </tr>
      </thead>
      <tbody className="text-sm">
        {expenses.map((ex) => (
          <tr key={ex.id} className="border-b border-slate-50 hover:bg-slate-50">
            <td className="py-3 text-slate-500">{ex.date}</td>
            <td className="py-3 font-medium text-slate-700">{ex.description}</td>
            <td className="py-3 text-slate-500">{ex.supplier || '-'}</td>
            <td className="py-3 text-right font-mono">{ex.price?.toFixed(2)} kr.</td>
            <td className="py-3 text-center">
              {ex.receiptUrl ? (
                <a 
                  href={ex.receiptUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
                >
                  <Image size={14} /> Vis
                </a>
              ) : (
                <span className="text-slate-300">-</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}