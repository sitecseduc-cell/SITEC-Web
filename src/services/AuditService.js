import { supabase } from '../supabaseClient';

/**
 * Serviço de Auditoria para registrar ações dos usuários.
 */
export const AuditService = {
    /**
     * Registra uma ação no log de auditoria.
     * @param {string} userId - ID do usuário que executou a ação.
     * @param {string} action - Nome da ação (ex: 'PROCESS_UPDATED', 'LOGIN').
     * @param {object} details - Objeto com detalhes adicionais.
     */
    logAction: async (userId, action, details = {}) => {
        try {
            if (!userId) {
                console.warn('AuditService: userId não fornecido para log', action);
                return;
            }

            const { error } = await supabase
                .from('audit_logs')
                .insert([
                    {
                        user_id: userId,
                        action: action,
                        details: details,
                        created_at: new Date(),
                    }
                ]);

            if (error) {
                console.error('AuditService: Erro ao salvar log', error);
            }
        } catch (err) {
            console.error('AuditService: Erro inesperado', err);
        }
    },

    /**
     * Busca logs de auditoria com filtros opcionais.
     * Apenas Gestores/Suporte devem ter acesso (garantido por RLS).
     * @param {object} filters - { userId, action, startDate, endDate }
     */
    getLogs: async (filters = {}) => {
        let query = supabase
            .from('audit_logs')
            .select(`
        *,
        users ( full_name, email, role )
      `)
            .order('created_at', { ascending: false });

        if (filters.userId) query = query.eq('user_id', filters.userId);
        if (filters.action) query = query.ilike('action', `%${filters.action}%`);
        if (filters.startDate) query = query.gte('created_at', filters.startDate);
        if (filters.endDate) query = query.lte('created_at', filters.endDate);

        const { data, error } = await query;

        if (error) throw error;
        return data;
    }
};
