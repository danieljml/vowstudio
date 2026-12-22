import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { LockIcon, MailIcon, UserIcon } from '../../common/Icons/Icons';

interface RegisterFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
  hint?: string;
}

export default function RegisterForm({ onSuccess, onSwitchToLogin, hint }: RegisterFormProps) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = register(name, email, password);
    if (!res.ok) {
      setError(res.error || 'No se pudo crear la cuenta.');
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
          <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre completo" className="w-full rounded-full border border-slate-200 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <div className="relative">
          <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" className="w-full rounded-full border border-slate-200 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <div className="relative">
          <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="password" required minLength={4} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña (mín. 4 caracteres)" className="w-full rounded-full border border-slate-200 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <button type="submit" className="w-full rounded-full bg-[#E11D48] py-3 text-xs font-semibold text-white shadow-md hover:bg-rose-700">
          Crear cuenta y entrar al Editor
        </button>
      </form>
      {onSwitchToLogin && (
        <p className="text-center text-xs text-[#6B7280]">
          ¿Ya tienes cuenta?{' '}
          <button type="button" onClick={onSwitchToLogin} className="font-bold text-[#E11D48] hover:underline">Iniciar sesión</button>
        </p>
      )}
    </div>
  );
}