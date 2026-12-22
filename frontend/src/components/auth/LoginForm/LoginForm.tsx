import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { DEMO_USER } from '../../../services/authService';
import { LockIcon, MailIcon, ShieldCheckIcon } from '../../common/Icons/Icons';

interface LoginFormProps {
  onSuccess?: () => void;
  onSwitchToRegister?: () => void;
  hint?: string;
}

export default function LoginForm({ onSuccess, onSwitchToRegister, hint }: LoginFormProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error || 'No se pudo iniciar sesión.');
      return;
    }
    setError('');
    if (onSuccess) onSuccess();
  };

  return (
    <div className="space-y-4">
      {hint && (
        <div className="rounded-2xl border border-rose-100 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-800">
          {hint}
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" className="w-full rounded-full border border-slate-200 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <div className="relative">
          <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="password" required minLength={4} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" className="w-full rounded-full border border-slate-200 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <button type="submit" className="w-full rounded-full bg-[#E11D48] py-3 text-xs font-semibold text-white shadow-md hover:bg-rose-700">
          Iniciar sesión y abrir Editor
        </button>
      </form>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-[11px] text-[#6B7280]">
        <span>Demo: <strong className="text-[#111827]">{DEMO_USER.email}</strong> / <strong className="text-[#111827]">{DEMO_USER.password}</strong></span>
        <button type="button" onClick={() => { setEmail(DEMO_USER.email); setPassword(DEMO_USER.password); setError(''); }} className="font-bold text-[#E11D48] hover:underline">
          Autocompletar
        </button>
      </div>
      {onSwitchToRegister && (
        <p className="text-center text-xs text-[#6B7280]">
          ¿No tienes cuenta?{' '}
          <button type="button" onClick={onSwitchToRegister} className="font-bold text-[#E11D48] hover:underline">Crear cuenta</button>
        </p>
      )}
      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
        <ShieldCheckIcon className="h-3.5 w-3.5 text-emerald-500" />
        Sesión local protegida (lista para migrar a API en Fase 6)
      </p>
    </div>
  );
}