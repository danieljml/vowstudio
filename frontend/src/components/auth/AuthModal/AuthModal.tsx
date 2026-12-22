import React, { useState, useEffect } from 'react';
import LoginForm from '../LoginForm/LoginForm';
import RegisterForm from '../RegisterForm/RegisterForm';
import { LockIcon, XIcon } from '../../common/Icons/Icons';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  hint?: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AuthModal({ isOpen, initialMode = 'login', hint, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-[26px] border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-[#E11D48]">
              <LockIcon className="h-4 w-4" />
            </div>
            <h3 className="text-base font-extrabold text-[#111827]">
              {mode === 'login' ? 'Inicia sesión' : 'Crea tu cuenta'}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100">
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {mode === 'login' ? (
          <LoginForm hint={hint} onSuccess={() => { onClose(); onSuccess?.(); }} onSwitchToRegister={() => setMode('register')} />
        ) : (
          <RegisterForm hint={hint} onSuccess={() => { onClose(); onSuccess?.(); }} onSwitchToLogin={() => setMode('login')} />
        )}
      </div>
    </div>
  );
}