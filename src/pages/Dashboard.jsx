import React, { useState } from 'react';
import { useProjects } from '@/features/projects/useProjects';
import { Button } from '@/components/ui/Button';
import { ProjectList } from '@/features/projects/ProjectList';
import { NewProjectModal } from '@/features/projects/NewProjectModal';
import { Plus } from 'lucide-react';

export default function Dashboard() {
  const { projects, loading } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Overblik</h1>
          <p className="text-slate-500">Velkommen tilbage til kontoret</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          Ny Sag
        </Button>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium mb-1">Aktive Sager</h3>
          <p className="text-3xl font-bold text-piblo-blue">{projects.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium mb-1">Mangler Fakturering</h3>
          <p className="text-3xl font-bold text-amber-500">0</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium mb-1">Medarbejdere</h3>
          <p className="text-3xl font-bold text-green-500">--</p>
        </div>
      </div>

      {/* Projects List */}
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-4">Dine Sager</h2>
        {loading ? (
          <div className="text-center py-12 text-slate-400">Indlæser sager...</div>
        ) : (
          <ProjectList projects={projects} />
        )}
      </div>

      {/* Modals */}
      <NewProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}