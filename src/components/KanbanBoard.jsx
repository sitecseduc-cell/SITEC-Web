import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/Icon';
import StatusBadge from './ui/StatusBadge';

const KanbanBoard = ({ processes, onEditProcess, refreshProcesses }) => {
    const { user } = useAuth();

    const columns = {
        'Pendente': { id: 'Pendente', title: 'Pendente', color: 'bg-yellow-100 dark:bg-yellow-900/20' },
        'Em Análise': { id: 'Em Análise', title: 'Em Análise', color: 'bg-blue-100 dark:bg-blue-900/20' },
        'Aprovado': { id: 'Aprovado', title: 'Aprovado', color: 'bg-emerald-100 dark:bg-emerald-900/20' },
        'Rejeitado': { id: 'Rejeitado', title: 'Rejeitado', color: 'bg-red-100 dark:bg-red-900/20' },
    };

    // Agrupar processos por status
    const getProcessesByStatus = (status) => {
        return processes.filter(p => p.status === status);
    };

    const onDragEnd = async (result) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;
        if (destination.droppableId === source.droppableId && destination.index === source.index) return;

        const newStatus = destination.droppableId;
        const processId = draggableId;

        // Otimistic UPDATE (se tivéssemos estado local complexo, atualizaríamos aqui)

        // Atualizar no Supabase
        try {
            const { error } = await supabase
                .from('processes')
                .update({ status: newStatus })
                .eq('id', processId);

            if (error) throw error;

            // Log de Auditoria seria ideal aqui
            console.log(`Processo ${processId} movido para ${newStatus}`);

            // Recarregar
            refreshProcesses();
        } catch (error) {
            console.error("Erro ao mover processo:", error);
            alert("Erro ao atualizar status do processo.");
        }
    };

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex overflow-x-auto pb-4 gap-4 h-[calc(100vh-200px)]">
                {Object.values(columns).map(column => (
                    <div key={column.id} className="flex-shrink-0 w-80 flex flex-col bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className={`p-4 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center ${column.color}`}>
                            {column.title}
                            <span className="text-xs bg-white dark:bg-slate-800 px-2 py-1 rounded-full opacity-70">
                                {getProcessesByStatus(column.id).length}
                            </span>
                        </div>

                        <Droppable droppableId={column.id}>
                            {(provided, snapshot) => (
                                <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className={`flex-1 p-2 overflow-y-auto space-y-3 transition-colors ${snapshot.isDraggingOver ? 'bg-indigo-50/50 dark:bg-indigo-900/20' : ''}`}
                                >
                                    {getProcessesByStatus(column.id).map((process, index) => (
                                        <Draggable key={process.id} draggableId={process.id} index={index}>
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    onClick={() => onEditProcess(process)}
                                                    className={`
                            bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 
                            hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500 transition-all cursor-pointer
                            ${snapshot.isDragging ? 'shadow-xl rotate-2 scale-105 z-50' : ''}
                          `}
                                                >
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className="text-xs font-mono text-slate-400">{process.process_id}</span>
                                                        <StatusBadge status={process.status} size="sm" />
                                                    </div>
                                                    <h4 className="text-sm font-semibold text-slate-800 dark:text-gray-100 line-clamp-2 mb-2">
                                                        {process.title || process.solicitante}
                                                    </h4>
                                                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 gap-2">
                                                        <Icon name="user" size={12} />
                                                        <span>{process.users?.full_name || 'Usuário'}</span>
                                                    </div>
                                                    {process.priority && (
                                                        <div className="mt-2 text-xs">
                                                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${process.priority === 'Urgente' ? 'text-rose-600 bg-rose-50' :
                                                                    process.priority === 'Alta' ? 'text-orange-600 bg-orange-50' :
                                                                        'text-slate-500 bg-slate-100'
                                                                }`}>
                                                                {process.priority}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </div>
                ))}
            </div>
        </DragDropContext>
    );
};

export default KanbanBoard;
