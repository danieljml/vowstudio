import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm/LoginForm';
import RegisterForm from '../components/auth/RegisterForm/RegisterForm';
import FlatVectorScene from '../components/editor/WeddingCanvas/FlatVectorScene';
import { useInvitation } from '../context/InvitationContext';
import { useToast } from '../context/ToastContext';
import { LockIcon } from '../components/common/Icons/Icons';

export default function AuthPage({ initialMode = 'login' }: { initialMode?: 'login' | 'register' }) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const { weddingData, activeGroom, activeBride, activeScenario } = useInvitation();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const target = (location.state as { from?: string } | null)?.from || '/editor';

  const handleSuccess = () => {
    showToast('¡Sesión iniciada! Tu diseño está listo.');
    navigate(target, { replace: true });
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold text-[#E11D48]">
            <LockIcon className="h-3.5 w-3.5" /> Acceso privado al estudio
          </span>
          <h1 className="text-3xl font-extrabold text-[#111827]">
            {mode === 'login' ? 'Inicia sesión para editar tu boda' : 'Crea tu cuenta gratis'}
          </h1>
          <p className="text-sm text-[#6B7280]">
            Conservaremos tu pareja ({activeBride.name} &amp; {activeGroom.name}) en el escenario {activeScenario.name}.
          </p>
          <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white p-3 shadow-sm">
            <div className="aspect-video overflow-hidden rounded-[16px]">
              <FlatVectorScene scenarioId={weddingData.scenarioId} groom={activeGroom} bride={activeBride} pose={weddingData.pose} showHearts={weddingData.showHearts} />
            </div>
          </div>
        </div>

        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-xl lg:col-span-6 sm:p-7">
          <div className="mb-5 grid grid-cols-2 rounded-full bg-slate-100 p-1">
            <button type="button" onClick={() => setMode('login')} className={`rounded-full py-2 text-xs font-semibold ${mode === 'login' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280]'}`}>Iniciar sesión</button>
            <button type="button" onClick={() => setMode('register')} className={`rounded-full py-2 text-xs font-semibold ${mode === 'register' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280]'}`}>Crear cuenta</button>
          </div>
          {mode === 'login' ? (
            <LoginForm onSuccess={handleSuccess} onSwitchToRegister={() => setMode('register')} />
          ) : (
            <RegisterForm onSuccess={handleSuccess} onSwitchToLogin={() => setMode('login')} />
          )}
        </div>
      </div>
    </main>
  );
}