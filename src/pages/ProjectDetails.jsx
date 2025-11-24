import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjectDetails } from '@/features/projects/useProjectDetails';
import { ExpenseList } from '@/features/expenses/ExpenseList';
import { MileageList } from '@/features/mileage/MileageList';
import { ArrowLeft, Briefcase, Wallet, Car, FileText } from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { project, expenses, mileage, loading } = useProjectDetails(id);
  const [activeTab, setActiveTab] = useState('overview');

  if (loading) return <div className="p-12 text-center text-slate-400">Indlæser sag...</div>;
  if (!project) return <div className="p-12 text-center text-red-400">Sag ikke fundet.</div>;

  const TabButton = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
        activeTab === id 
          ? 'border-piblo-blue text-piblo-blue' 
          : 'border-transparent text-slate-500 hover:text-slate-700'
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );

  return (
    <div>
      {/* Header */}
      <button 
        onClick={() => navigate('/')} 
        className="flex items-center gap-2 text-slate-400 hover:text-slate-600 mb-4 text-sm"
      >
        <ArrowLeft size={16} /> Tilbage til overblik
      </button>

      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="font-mono text-lg text-slate-400 font-normal">#{project.projectNumber}</span>
            {project.name}
          </h1>
          <p className="text-slate-500">{project.street}, {project.zip} {project.city}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Kunde</p>
          <p className="font-medium text-slate-800">{project.customerName}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-6">
        <TabButton id="overview" icon={Briefcase} label="Overblik" />
        <TabButton id="expenses" icon={Wallet} label="Udgifter & Materialer" />
        <TabButton id="mileage" icon={Car} label="Kørsel" />
        <TabButton id="files" icon={FileText} label="Filer" />
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 min-h-[400px]">
        
        {activeTab === 'overview' && (
          <div className="space-y-6">
             <h3 className="font-bold text-slate-800">Økonomisk Overblik</h3>
             <div className="grid grid-cols-3 gap-4">
               <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                 <p className="text-xs text-slate-400 uppercase">Udgifter i alt</p>
                 <p className="text-2xl font-bold text-slate-700">
                   {expenses.reduce((sum, ex) => sum + Number(ex.price), 0).toFixed(2)} kr.
                 </p>
               </div>
               <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                 <p className="text-xs text-slate-400 uppercase">Kørte km</p>
                 <p className="text-2xl font-bold text-slate-700">
                   {mileage.reduce((sum, m) => sum + (m.isRoundTrip ? m.distance * 2 : Number(m.distance)), 0).toFixed(1)} km
                 </p>
               </div>
             </div>
          </div>
        )}

        {activeTab === 'expenses' && (
          <div>
             <h3 className="font-bold text-slate-800 mb-4">Registrerede Udgifter</h3>
             <ExpenseList expenses={expenses} />
          </div>
        )}

        {activeTab === 'mileage' && (
           <div>
             <h3 className="font-bold text-slate-800 mb-4">Kørebog</h3>
             <MileageList mileage={mileage} />
          </div>
        )}

        {activeTab === 'files' && (
          <div className="text-center py-12 text-slate-400">
            <FileText size={48} className="mx-auto mb-4 opacity-20" />
            <p>Filmodulet kommer i næste opdatering</p>
          </div>
        )}

      </div>
    </div>
  );
}