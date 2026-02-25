import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '../../supabaseClient';
import AuthLayout from '../../layouts/AuthLayout';
import { ImmersiveLoader } from '../../components/ui/Loading';
import { Mail, Lock, User, KeyRound, Loader2, ArrowRight, CheckCircle, AlertCircle, Hexagon } from 'lucide-react';

// --- ZOD SCHEMAS ---
const loginSchema = z.object({
  email: z.string().email("E-mail inválido").min(1, "E-mail é obrigatório"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

const registerSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "As senhas não conferem",
  path: ["confirmPassword"],
});

const forgotSchema = z.object({
  email: z.string().email("E-mail inválido"),
});

// --- COMPONENTE PRINCIPAL ---
const LoginComponent = ({ darkMode, toggleDarkMode }) => {
  const [view, setView] = useState('login'); // 'login', 'register', 'forgot'
  const [globalMessage, setGlobalMessage] = useState(null); // { type: 'success' | 'error', text: '' }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Hooks do React Hook Form para cada view
  const { register: regLogin, handleSubmit: subLogin, formState: { errors: errLogin } } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const { register: regRegister, handleSubmit: subRegister, formState: { errors: errRegister } } = useForm({
    resolver: zodResolver(registerSchema)
  });

  const { register: regForgot, handleSubmit: subForgot, formState: { errors: errForgot } } = useForm({
    resolver: zodResolver(forgotSchema)
  });

  const clearMessage = () => setGlobalMessage(null);

  // --- HANDLERS ---

  const handleLogin = async (data) => {
    clearMessage();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (error) throw error;
      // Navegação automática ou callback
    } catch (error) {
      console.error("Login error:", error);
      let msg = 'E-mail ou senha inválidos.';
      if (error.message && error.message.includes("Email not confirmed")) {
        msg = 'Por favor, verifique seu e-mail para confirmar sua conta.';
      }
      setGlobalMessage({ type: 'error', text: msg });
      setIsSubmitting(false);
    }
  };

  const handleRegister = async (data) => {
    clearMessage();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: { full_name: data.name },
        },
      });
      if (error) throw error;
      setGlobalMessage({ type: 'success', text: 'Conta criada! Verifique seu e-mail para confirmar.' });
      setIsSubmitting(false);
      // Opcional: mudar para view de login ou exibir mensagem e travar
    } catch (error) {
      console.error("Register error:", error);
      setGlobalMessage({ type: 'error', text: 'Erro ao criar conta. Tente novamente.' });
      setIsSubmitting(false);
    }
  };

  const handleForgot = async (data) => {
    clearMessage();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setGlobalMessage({ type: 'success', text: 'Link de recuperação enviado para seu e-mail.' });
    } catch (error) {
      console.error("Forgot error:", error);
      setGlobalMessage({ type: 'error', text: 'Erro ao processar solicitação.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- RENDERIZADORES DE CAMPO ---

  const InputGroup = ({ id, type, label, icon: IconComp, register, error }) => (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
          <IconComp size={18} strokeWidth={2} />
        </div>
        <input
          id={id}
          type={type}
          {...register(id)}
          disabled={isSubmitting}
          className={`input-glass ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
          placeholder={`Digite ${label.toLowerCase()}...`}
        />
      </div>
      {error && <span className="text-xs text-red-500 ml-1">{error.message}</span>}
    </div>
  );

  return (
    <>
      <ImmersiveLoader active={isSubmitting} />

      {/* Background Decor que reforça o Aurora */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[15%] w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-float delay-0" />
        <div className="absolute bottom-[20%] right-[15%] w-72 h-72 bg-violet-500/10 rounded-full blur-3xl animate-float delay-1000" />
      </div>

      <AuthLayout
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        // Props vazias pois o conteúdo interno cuidará do título e ícone
        title=""
        description=""
        icon=""
        iconColor=""
      >
        <div className="w-full">
          {/* Header Dinâmico */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4 group cursor-default">
              <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-500" />
              <div className="relative p-4 bg-white/80 dark:bg-slate-800/80 rounded-2xl shadow-lg ring-1 ring-black/5 dark:ring-white/10 backdrop-blur-md">
                <Hexagon className="w-8 h-8 text-indigo-600 dark:text-indigo-400 fill-indigo-100 dark:fill-indigo-900/30 animate-pulse" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              {view === 'login' && 'Bem-vindo de volta'}
              {view === 'register' && 'Crie sua conta'}
              {view === 'forgot' && 'Recuperar Acesso'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              {view === 'login' && 'Acesse sua conta SITEC para continuar'}
              {view === 'register' && 'Comece sua jornada no SITEC hoje'}
              {view === 'forgot' && 'Enviaremos um link para seu e-mail'}
            </p>
          </div>

          {/* Mensagens Globais */}
          {globalMessage && (
            <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm animate-fadeIn ${globalMessage.type === 'error'
                ? 'bg-red-50/80 dark:bg-red-900/20 text-red-700 dark:text-red-300 ring-1 ring-red-200 dark:ring-red-900/50'
                : 'bg-emerald-50/80 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-900/50'
              }`}>
              {globalMessage.type === 'error' ? <AlertCircle size={18} className="shrink-0 mt-0.5" /> : <CheckCircle size={18} className="shrink-0 mt-0.5" />}
              <p>{globalMessage.text}</p>
            </div>
          )}

          {/* --- VIEW: LOGIN --- */}
          {view === 'login' && (
            <form onSubmit={subLogin(handleLogin)} className="space-y-5 animate-fadeIn">
              <InputGroup id="email" type="email" label="E-mail" icon={Mail} register={regLogin} error={errLogin.email} />
              <InputGroup id="password" type="password" label="Senha" icon={Lock} register={regLogin} error={errLogin.password} />

              <div className="flex justify-end pt-1">
                <button type="button" onClick={() => { clearMessage(); setView('forgot'); }} className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 hover:underline transition-all">
                  Esqueceu a senha?
                </button>
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary-glass group mt-2">
                <span>Acessar Plataforma</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center pt-4 border-t border-slate-200/50 dark:border-slate-700/50 mt-6">
                <span className="text-sm text-slate-500">Não tem uma conta? </span>
                <button type="button" onClick={() => { clearMessage(); setView('register'); }} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors">
                  Cadastre-se grátis
                </button>
              </div>
            </form>
          )}

          {/* --- VIEW: REGISTER --- */}
          {view === 'register' && (
            <form onSubmit={subRegister(handleRegister)} className="space-y-4 animate-fadeIn">
              <InputGroup id="name" type="text" label="Nome Completo" icon={User} register={regRegister} error={errRegister.name} />
              <InputGroup id="email" type="email" label="E-mail" icon={Mail} register={regRegister} error={errRegister.email} />
              <div className="grid grid-cols-2 gap-4">
                <InputGroup id="password" type="password" label="Senha" icon={Lock} register={regRegister} error={errRegister.password} />
                <InputGroup id="confirmPassword" type="password" label="Confirmar" icon={KeyRound} register={regRegister} error={errRegister.confirmPassword} />
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary-glass group mt-4">
                <span>Criar Conta</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center pt-4">
                <button type="button" onClick={() => { clearMessage(); setView('login'); }} className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  ← Voltar para login
                </button>
              </div>
            </form>
          )}

          {/* --- VIEW: FORGOT --- */}
          {view === 'forgot' && (
            <form onSubmit={subForgot(handleForgot)} className="space-y-5 animate-fadeIn">
              <div className="text-center mb-2 px-4">
                <p className="text-sm text-slate-500">Digite seu e-mail abaixo e enviaremos um link seguro para redefinir sua senha.</p>
              </div>

              <InputGroup id="email" type="email" label="E-mail" icon={Mail} register={regForgot} error={errForgot.email} />

              <button type="submit" disabled={isSubmitting} className="btn-primary-glass group mt-2">
                <span>Enviar Link</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center pt-4">
                <button type="button" onClick={() => { clearMessage(); setView('login'); }} className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  ← Voltar para login
                </button>
              </div>
            </form>
          )}
        </div>
      </AuthLayout>
    </>
  );
};

export default LoginComponent;
