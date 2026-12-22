import React, { useState } from 'react';
import { useInvitation } from '../context/InvitationContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { invitationService } from '../services/invitationService';
import { generateSlug } from '../utils/generateSlug';
import StepNavigation from '../components/editor/StepNavigation/StepNavigation';
import WeddingCanvas from '../components/editor/WeddingCanvas/WeddingCanvas';
import WeddingForm from '../components/editor/WeddingForm/WeddingForm';
import CharacterGallery from '../components/editor/CharacterGallery/CharacterGallery';
import SceneGallery from '../components/editor/SceneGallery/SceneGallery';
import Preview from '../components/editor/Preview/Preview';
import MobilePreviewModal from '../components/editor/Preview/MobilePreviewModal';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/common/Icons/Icons';

export default function EditorPage() {
  const { weddingData, updateField, activeGroom, activeBride, activeScenario, savedNotice } = useInvitation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCopyLink = () => {
    const slug = generateSlug(weddingData.brideName, weddingData.groomName);
    const url = `${window.location.origin}/boda/${slug}`;
    try {
      if (navigator.clipboard) navigator.clipboard.writeText(url);
    } catch {
      // Ignorar
    }
    showToast(`Enlace copiado: /boda/${slug}`);
  };

  const handlePublish = () => {
    const record = invitationService.publish(weddingData, user?.email || 'demo@vowstudio.app');
    showToast(`¡Invitación publicada en /boda/${record.slug}!`);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <StepNavigation currentStep={step} onSelectStep={setStep} savedNotice={savedNotice} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <WeddingCanvas
            title={`${weddingData.brideName || 'Sofía'} & ${weddingData.groomName || 'Mateo'}`}
            subtitle={activeScenario.name}
            scenarioId={weddingData.scenarioId}
            groom={activeGroom}
            bride={activeBride}
            pose={weddingData.pose}
            showHearts={weddingData.showHearts}
            onPoseChange={(p) => updateField('pose', p)}
            onToggleHearts={() => updateField('showHearts', !weddingData.showHearts)}
            onOpenMobilePreview={() => setMobileOpen(true)}
          />
        </section>

        <section className="lg:col-span-5">
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            {step === 1 && <WeddingForm mode="info" data={weddingData} onChange={updateField} />}
            {step === 2 && (
              <CharacterGallery
                groomId={weddingData.groomId}
                brideId={weddingData.brideId}
                onSelectGroom={(id) => updateField('groomId', id)}
                onSelectBride={(id) => updateField('brideId', id)}
              />
            )}
            {step === 3 && (
              <SceneGallery
                selectedId={weddingData.scenarioId}
                groom={activeGroom}
                bride={activeBride}
                pose={weddingData.pose}
                onSelect={(id) => updateField('scenarioId', id)}
              />
            )}
            {step === 4 && <WeddingForm mode="style" data={weddingData} onChange={updateField} />}
            {step === 5 && (
              <Preview
                data={weddingData}
                onOpenMobile={() => setMobileOpen(true)}
                onCopyLink={handleCopyLink}
                onPublish={handlePublish}
              />
            )}

            <div className="my-6 flex items-center justify-between border-t border-slate-100 pt-4 md:mb-0">
              <button type="button" disabled={step === 1} onClick={() => setStep((s) => Math.max(1, s - 1))} className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#6B7280] disabled:opacity-40">
                <ChevronLeftIcon className="h-4 w-4" /> Anterior
              </button>
              <button type="button" disabled={step === 5} onClick={() => setStep((s) => Math.min(5, s + 1))} className="inline-flex items-center gap-1 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40">
                Siguiente <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>

      <MobilePreviewModal isOpen={mobileOpen} data={weddingData} groom={activeGroom} bride={activeBride} onClose={() => setMobileOpen(false)} />
    </main>
  );
}