import React from 'react';
import { ArrowRightLeft } from 'lucide-react';

export function MileageList({ mileage }) {
  if (mileage.length === 0) return <div className="text-slate-400 text-sm p-4">Ingen kørsel registreret endnu.</div>;

  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="text-xs text-slate-500 border-b border-slate-100">
          <th className="py-2">Dato</th>
          <th className="py-2">Rute</th>
          <th className="py-2 text-center">Type</th>
          <th className="py-2 text-right">Afstand</th>
        </tr>
      </thead>
      <tbody className="text-sm">
        {mileage.map((m) => (
          <tr key={m.id} className="border-b border-slate-50 hover:bg-slate-50">
            <td className="py-3 text-slate-500">{m.date}</td>
            <td className="py-3">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">Fra: {m.fromAddress}</span>
                <span className="text-slate-700 font-medium">Til: {m.toAddress}</span>
              </div>
            </td>
            <td className="py-3 text-center">
              {m.isRoundTrip ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                  <ArrowRightLeft size={10} /> Tur/Retur
                </span>
              ) : (
                <span className="text-slate-400 text-[10px]">Enkelt</span>
              )}
            </td>
            <td className="py-3 text-right font-mono font-bold text-slate-700">
              {/* If roundtrip, visual distance is double, or just show input? Let's show total */}
              {m.isRoundTrip ? (m.distance * 2).toFixed(1) : Number(m.distance).toFixed(1)} km
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}