import React, { useState, useEffect } from 'react';
import { useAudit } from '../../hooks/useAudit';
import { useAuth } from '../../context/AuthContext';
import Icon from '../../components/Icon';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const AuditLogViewer = () => {
    const { fetchLogs, logs, loading } = useAudit();
    const { user } = useAuth();
    const [filterUser, setFilterUser] = useState('');
    const [filterAction, setFilterAction] = useState('');

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchLogs({ userId: filterUser, action: filterAction });
    };

    if (!user || (user.role !== 'Gestor' && user.role !== 'Analista' && user.role !== 'Suporte')) { // Ajustar permissão conforme regra
        return <div className="p-8 text-center text-slate-500">Acesso restrito.</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Auditoria do Sistema</h2>
                    <p className="text-slate-500 dark:text-slate-400">Rastreabilidade de ações e segurança.</p>
                </div>
                {/* Filtros Simples */}
                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar Ação..."
                            className="pl-3 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                            value={filterAction}
                            onChange={(e) => setFilterAction(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                        <Icon name="search" className="w-4 h-4" />
                    </button>
                    <button type="button" onClick={() => { setFilterAction(''); fetchLogs({}); }} className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        <Icon name="x" className="w-4 h-4" />
                    </button>
                </form>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 font-medium">
                            <tr>
                                <th className="px-6 py-4">Data/Hora</th>
                                <th className="px-6 py-4">Usuário</th>
                                <th className="px-6 py-4">Ação</th>
                                <th className="px-6 py-4">Detalhes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {loading ? (
                                <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">Carregando logs...</td></tr>
                            ) : logs.length === 0 ? (
                                <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">Nenhum registro encontrado.</td></tr>
                            ) : (
                                logs.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
                                            {format(new Date(log.created_at), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="font-medium text-slate-800 dark:text-slate-200">
                                                    {log.users?.full_name || 'Usuário Removido'}
                                                </div>
                                            </div>
                                            <div className="text-xs text-slate-500">{log.users?.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-mono text-xs max-w-xs truncate" title={JSON.stringify(log.details, null, 2)}>
                                            {JSON.stringify(log.details)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AuditLogViewer;
