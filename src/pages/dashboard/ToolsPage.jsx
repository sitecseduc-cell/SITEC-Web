import React, { useState } from 'react';
import { addBusinessDays, format } from 'date-fns';
import Icon from '../../components/Icon';

const ToolsPage = () => {
    const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [days, setDays] = useState(5);
    const [resultDate, setResultDate] = useState('');

    const calculateDeadline = () => {
        const start = new Date(startDate);
        const result = addBusinessDays(start, parseInt(days));
        setResultDate(format(result, 'dd/MM/yyyy'));
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Ferramentas Utilitárias</h2>
                <p className="text-slate-500">Calculadoras e utilitários diversos.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Calculadora de Prazos */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600">
                            <Icon name="calendar" size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Calculadora de Prazos (Dias Úteis)</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Data Inicial</label>
                            <input
                                type="date"
                                className="w-full px-3 py-2 border rounded-md dark:bg-slate-700 dark:border-slate-600"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Dias Úteis</label>
                            <input
                                type="number"
                                className="w-full px-3 py-2 border rounded-md dark:bg-slate-700 dark:border-slate-600"
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                            />
                        </div>
                        <button
                            onClick={calculateDeadline}
                            className="w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                        >
                            Calcular
                        </button>

                        {resultDate && (
                            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center">
                                <span className="text-sm text-green-800 dark:text-green-300">Prazo Final:</span>
                                <div className="text-xl font-bold text-green-900 dark:text-green-100">{resultDate}</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Assinador Digital (Mock) */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 opacity-70">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600">
                            <Icon name="penTool" size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Assinador Digital</h3>
                    </div>
                    <div className="h-40 bg-slate-100 dark:bg-slate-900 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
                        Área de Assinatura (Em Breve)
                    </div>
                    <button className="w-full mt-4 py-2 bg-slate-200 text-slate-500 rounded-md cursor-not-allowed">
                        Salvar Assinatura
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ToolsPage;
