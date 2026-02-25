import React, { useState } from 'react';
import Icon from '../../components/Icon';

// Componente simples para Documentos
const DocumentosPage = () => {
    const [files, setFiles] = useState([
        { id: 1, name: 'Decreto_2024.pdf', type: 'application/pdf', size: '2.4 MB', date: '2024-02-01' },
        { id: 2, name: 'Modelo_Portaria.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: '150 KB', date: '2024-01-28' },
        { id: 3, name: 'Manual_Conduta.pdf', type: 'application/pdf', size: '5.1 MB', date: '2024-01-15' },
        { id: 4, name: 'Logo_SITEC.png', type: 'image/png', size: '2 MB', date: '2024-01-10' },
    ]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Documentos e Arquivos (GED)</h2>
                    <p className="text-slate-500">Repositório central de documentos.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    <Icon name="upload" size={18} />
                    Upload Arquivo
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {files.map(file => (
                    <div key={file.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition cursor-pointer flex flex-col items-center text-center gap-3">
                        <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-full">
                            <Icon name={file.type.includes('pdf') ? 'fileText' : 'image'} size={24} className="text-slate-600 dark:text-slate-300" />
                        </div>
                        <div>
                            <h4 className="font-medium text-slate-800 dark:text-white text-sm truncate w-32">{file.name}</h4>
                            <p className="text-xs text-slate-500">{file.size} • {file.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DocumentosPage;
