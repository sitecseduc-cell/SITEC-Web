import React from 'react';
import Icon from '../../components/Icon';

const WikiPage = () => {
    const articles = [
        { id: 1, title: 'Como abrir um processo', category: 'Tutorial', views: 120 },
        { id: 2, title: 'Política de Senhas', category: 'Segurança', views: 85 },
        { id: 3, title: 'Fluxo de Aprovação de Compras', category: 'Procedimentos', views: 200 },
        { id: 4, title: 'Manual do Sistema v1.0', category: 'Manual', views: 340 },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Base de Conhecimento (Wiki)</h2>
                <p className="text-slate-500">Manuais, tutoriais e procedimentos internos.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map(article => (
                    <div key={article.id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-md font-medium">{article.category}</span>
                            <span className="text-xs text-slate-400 flex items-center gap-1"><Icon name="eye" size={12} /> {article.views}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">{article.title}</h3>
                        <p className="text-slate-500 text-sm line-clamp-3">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                        <button className="mt-4 text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
                            Ler Artigo <Icon name="arrowRight" size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WikiPage;
