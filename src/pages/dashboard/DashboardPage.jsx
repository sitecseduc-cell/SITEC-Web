import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useProcesses from '../../hooks/useProcesses';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';

// Layouts e Modais
import DashboardLayout from '../../layouts/DashboardLayout';
import ProcessModal from '../../components/ProcessModal';
import SupportModal from '../../components/SupportModal';

// Páginas e Componentes
import DashboardGestorComponent from './GestorDashboard';
import DashboardAnalistaComponent from './AnalistaDashboard';
import DashboardSuporteComponent from './SuporteDashboard';
import AuditPage from './AuditPage';
import DocumentosPage from './DocumentosPage';
import AgendaPage from './AgendaPage';
import WikiPage from './WikiPage';
import EquipePage from './EquipePage';
import TabelaProcessosRecentes from '../../components/TabelaProcessosRecentes';
import KanbanBoard from '../../components/KanbanBoard';
import FerramentasComponent from './ToolsPage'; // Using ToolsPage as FerramentasComponent now? Or merging? Let's check. 
// FerramentasComponent was imported from '../../components/FerramentasComponent'. Let's swap it to the new ToolsPage or keep existing and link.
// The user asked for NEW tools. I will replacing the old Ferramentas import with the new ToolsPage which includes old Tools if I merged them? 
// Actually I created ToolsPage.jsx. I should use that.
import SettingsComponent from '../settings/Settings';
import PlaceholderComponent from '../../components/PlaceholderComponent';
import AboutSeduc from './AboutSeduc';
import Icon from '../../components/Icon';

const DashboardPage = () => {
  const { user } = useAuth();
  const { processes, refetch } = useProcesses(user);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'

  // Estados dos Modais
  const [isProcessModalOpen, setIsProcessModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [currentProcess, setCurrentProcess] = useState(null);

  // Handlers
  const handleEditProcess = (process) => {
    setCurrentProcess(process);
    setIsProcessModalOpen(true);
  };

  const handleContactSupport = () => {
    setIsSupportModalOpen(true);
  };

  const handleExportExcel = () => {
    const dataToExport = processes.map(p => ({
      ID: p.process_id,
      Título: p.title || p.solicitante,
      Status: p.status,
      Prioridade: p.priority,
      Criado_Em: format(new Date(p.created_at), 'dd/MM/yyyy HH:mm'),
      Responsável: p.users?.full_name || 'N/A'
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Processos");
    XLSX.writeFile(wb, `Relatorio_Processos_${format(new Date(), 'yyyyMMdd')}.xlsx`);
  };

  // Props comuns
  const commonProps = {
    user,
    processes,
    onContactSupport: handleContactSupport,
    onEditProcess: handleEditProcess,
  };

  // Define a Home baseada no cargo
  const RoleBasedHome = () => {
    switch (user.role) {
      case 'Gestor': return <DashboardGestorComponent {...commonProps} activeTab="Início" />;
      case 'Analista': return <DashboardAnalistaComponent {...commonProps} activeTab="Início" />;
      case 'Suporte': return <DashboardSuporteComponent {...commonProps} activeTab="Tickets" />;
      default: return <PlaceholderComponent title="Acesso Negado" />;
    }
  };

  return (
    <>
      <Routes>
        <Route element={<DashboardLayout />}>
          {/* Rota Inicial (Visão Geral) */}
          <Route index element={<RoleBasedHome />} />

          {/* Rotas Específicas */}
          <Route path="processos" element={
            <div className="space-y-6 h-full flex flex-col">
              <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Gerenciamento de Processos</h2>
                  <p className="text-sm text-slate-500">Visualize e gerencie o fluxo de trabalho.</p>
                </div>
                <div className="flex items-center gap-2">
                  {/* Toggle View */}
                  <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-lg">
                    <button
                      onClick={() => setViewMode('table')}
                      className={`p-2 rounded-md transition-all ${viewMode === 'table' ? 'bg-white dark:bg-slate-600 shadow text-indigo-600' : 'text-slate-500'}`}
                      title="Visualização em Lista"
                    >
                      <Icon name="list" size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode('kanban')}
                      className={`p-2 rounded-md transition-all ${viewMode === 'kanban' ? 'bg-white dark:bg-slate-600 shadow text-indigo-600' : 'text-slate-500'}`}
                      title="Visualização Kanban"
                    >
                      <Icon name="layoutGrid" size={18} />
                    </button>
                  </div>

                  <button
                    onClick={handleExportExcel}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition"
                  >
                    <Icon name="fileText" size={16} />
                    Exportar
                  </button>

                  {user.role !== 'Suporte' && (
                    <button
                      onClick={() => handleEditProcess(null)}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-500/30"
                    >
                      <Icon name="plusCircle" size={18} />
                      Novo Processo
                    </button>
                  )}
                </div>
              </div>

              {viewMode === 'table' ? (
                <TabelaProcessosRecentes
                  processes={processes}
                  onEditProcess={handleEditProcess}
                  userRole={user.role}
                />
              ) : (
                <KanbanBoard
                  processes={processes}
                  onEditProcess={handleEditProcess}
                  refreshProcesses={refetch}
                />
              )}
            </div>
          } />

          <Route path="ferramentas" element={<FerramentasComponent />} />
          <Route path="documentos" element={<DocumentosPage />} />
          <Route path="agenda" element={<AgendaPage />} />
          <Route path="equipe" element={<EquipePage />} />
          <Route path="wiki" element={<WikiPage />} />

          <Route path="auditoria" element={<AuditPage />} />
          <Route path="configuracoes" element={<SettingsComponent user={user} />} />
          <Route path="relatorios" element={<PlaceholderComponent title="Relatórios" />} />

          {/* Rota do Easter Egg */}
          <Route path="sobre-seduc" element={<AboutSeduc />} />

          <Route path="usuarios" element={
            user.role === 'Suporte'
              ? <DashboardSuporteComponent {...commonProps} activeTab="Usuários" />
              : <Navigate to="/dashboard" />
          } />
        </Route>
      </Routes>

      {/* Modais Globais */}
      <ProcessModal
        isOpen={isProcessModalOpen}
        setIsOpen={setIsProcessModalOpen}
        process={currentProcess}
        user={user}
      />
      <SupportModal
        isOpen={isSupportModalOpen}
        setIsOpen={setIsSupportModalOpen}
        user={user}
      />
    </>
  );
};

export default DashboardPage;
