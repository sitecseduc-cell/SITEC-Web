import React from 'react';
import Icon from '../../components/Icon';

const EquipePage = () => {
    // Mock Data
    const users = [
        { id: 1, name: 'João Silva', role: 'Analista', sector: 'TI', status: 'online', processes: 12 },
        { id: 2, name: 'Maria Souza', role: 'Gestor', sector: 'RH', status: 'busy', processes: 5 },
        { id: 3, name: 'Carlos Oliveira', role: 'Suporte', sector: 'TI', status: 'offline', processes: 0 },
        { id: 4, name: 'Ana Costa', role: 'Analista', sector: 'Financeiro', status: 'online', processes: 8 },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Gestão de Equipe</h2>
                <p className="text-slate-500">Monitoramento de produtividade e status.</p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500">
                        <tr>
                            <th className="px-6 py-4 font-medium">Servidor</th>
                            <th className="px-6 py-4 font-medium">Setor</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Carga (Processos)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-medium text-slate-800 dark:text-white">{user.name}</div>
                                        <div className="text-xs text-slate-500">{user.role}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{user.sector}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border
                                        ${user.status === 'online' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                                            user.status === 'busy' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                                                'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'online' ? 'bg-emerald-500' :
                                                user.status === 'busy' ? 'bg-amber-500' :
                                                    'bg-slate-400'
                                            }`} />
                                        {user.status === 'online' ? 'Disponível' : user.status === 'busy' ? 'Ocupado' : 'Offline'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${Math.min(user.processes * 5, 100)}%` }} />
                                        </div>
                                        <span className="text-xs font-medium text-slate-600">{user.processes}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EquipePage;
