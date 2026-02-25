import React from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import ptBR from 'date-fns/locale/pt-BR';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useAuth } from '../../context/AuthContext';
import useProcesses from '../../hooks/useProcesses';

const locales = {
    'pt-BR': ptBR,
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

const AgendaPage = () => {
    const { user } = useAuth();
    const { processes } = useProcesses(user);

    // Mapear processos para eventos
    const events = processes
        .filter(p => p.due_date)
        .map(p => ({
            title: `Prazo: ${p.title || p.solicitante}`,
            start: new Date(p.due_date),
            end: new Date(p.due_date),
            allDay: true,
            resource: p
        }));

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col space-y-4">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Agenda e Prazos</h2>
                <p className="text-slate-500">Visualização de prazos processuais.</p>
            </div>
            <div className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <Calendar
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: '100%' }}
                    culture="pt-BR"
                    messages={{
                        next: "Próximo",
                        previous: "Anterior",
                        today: "Hoje",
                        month: "Mês",
                        week: "Semana",
                        day: "Dia"
                    }}
                />
            </div>
        </div>
    );
};

export default AgendaPage;
