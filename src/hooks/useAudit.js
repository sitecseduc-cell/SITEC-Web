import { useState, useCallback, useEffect } from 'react';
import { AuditService } from '../services/AuditService';
import { useAuth } from '../context/AuthContext';

export const useAudit = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [logs, setLogs] = useState([]);

    const logAction = useCallback(async (action, details) => {
        if (!user) return;
        await AuditService.logAction(user.uid, action, details);
    }, [user]);

    const fetchLogs = useCallback(async (filters = {}) => {
        setLoading(true);
        try {
            const data = await AuditService.getLogs(filters);
            setLogs(data);
            return data;
        } catch (error) {
            console.error("Erro ao buscar logs:", error);
            // Poderia usar toast aqui se desejado
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        logAction,
        fetchLogs,
        logs,
        loading
    };
};
