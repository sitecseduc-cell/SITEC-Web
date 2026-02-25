import React, { useState, useEffect, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { supabase } from '../supabaseClient';
import InputField from './InputField';
import SelectField from './SelectField';
import { PDFService } from '../services/PDFService';
import { AuditService } from '../services/AuditService';
import { FileText } from 'lucide-react';

const ProcessModal = ({ isOpen, setIsOpen, process, user }) => {
  const [formData, setFormData] = useState({
    solicitante: '',
    status: 'Pendente',
    descricao: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = process !== null;
  const statusOptions = ["Pendente", "Em Análise", "Aprovado", "Rejeitado"];

  useEffect(() => {
    if (isEditing) {
      setFormData({
        solicitante: process.solicitante || process.title || '',
        status: process.status || 'Pendente',
        descricao: process.descricao || process.description || ''
      });
    } else {
      setFormData({
        solicitante: '',
        status: 'Pendente',
        descricao: ''
      });
    }
  }, [process, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGeneratePortaria = () => {
    if (!formData.solicitante) return alert("Preencha o nome do solicitante/servidor.");

    // Dados simulados para o exemplo, idealmente viriam do formulário
    const portariaData = {
      servidorNome: formData.solicitante,
      matricula: "123.456-7",
      cargo: "Analista Técnico",
      setorDestino: "Departamento de Inovação"
    };

    PDFService.generatePortaria(portariaData);

    // Log de Auditoria
    AuditService.logAction(user.id, "GENERATE_PORTARIA", {
      processTitle: formData.solicitante,
      timestamp: new Date().toISOString()
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);

    try {
      if (isEditing) {
        const { error } = await supabase
          .from('processes')
          .update({
            title: formData.solicitante,
            description: formData.descricao,
            status: formData.status
          })
          .eq('id', process.id);

        if (error) throw error;

        // Log de Auditoria
        await AuditService.logAction(user.id, "UPDATE_PROCESS", {
          processId: process.id,
          newStatus: formData.status,
          previousStatus: process.status
        });

      } else {
        const processId = "PROC-" + Date.now();
        const { error } = await supabase
          .from('processes')
          .insert({
            process_id: processId,
            title: formData.solicitante,
            description: formData.descricao,
            status: formData.status,
            priority: "Média",
            category: "Geral",
            created_by: user.id,
            assigned_to: user.id,
          });

        if (error) throw error;

        // Log de Auditoria
        await AuditService.logAction(user.id, "CREATE_PROCESS", {
          processId: processId,
          title: formData.solicitante
        });
      }
      setIsSubmitting(false);
      setIsOpen(false);
    } catch (error) {
      console.error("Erro ao salvar processo:", error);
      setIsSubmitting(false);
      alert("Erro ao salvar processo.");
    }
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={setIsOpen}>
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 text-left align-middle shadow-xl transition-all border border-gray-100 dark:border-gray-700">
                <Dialog.Title as="h3" className="text-xl font-bold leading-6 text-gray-900 dark:text-white flex justify-between items-center">
                  <span>{isEditing ? 'Alterar Processo' : 'Registrar Novo Processo'}</span>

                  {isEditing && (
                    <button
                      type="button"
                      onClick={handleGeneratePortaria}
                      className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-2 py-1 rounded transition-colors"
                      title="Gerar Portaria de Movimentação"
                    >
                      <FileText size={14} />
                      Gerar Portaria
                    </button>
                  )}
                </Dialog.Title>

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                  <InputField
                    id="solicitante"
                    name="solicitante"
                    label="Nome do Solicitante / Título"
                    type="text"
                    value={formData.solicitante}
                    onChange={handleChange}
                    required
                  />
                  <SelectField
                    id="status"
                    name="status"
                    label="Status do Processo"
                    value={formData.status}
                    onChange={handleChange}
                    required
                  >
                    {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </SelectField>
                  <div>
                    <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Descrição/Observações</label>
                    <textarea
                      id="descricao"
                      name="descricao"
                      rows="4"
                      className="mt-1 block w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-gray-100"
                      value={formData.descricao}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mt-6 flex justify-end space-x-3">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-lg shadow-indigo-500/30"
                    >
                      {isSubmitting ? 'Salvando...' : 'Salvar Processo'}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ProcessModal;