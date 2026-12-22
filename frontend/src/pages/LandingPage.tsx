import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BRIDES, GROOMS } from '../data/characters'
import { ANIMATION_MODES, SCENARIOS } from '../data/scenarios'
import { useInvitation } from '../context/InvitationContext'
import { useAuth } from '../context/AuthContext'
import FlatVectorScene from '../components/editor/WeddingCanvas/FlatVectorScene'
import CharacterCard from '../components/editor/CharacterCard/CharacterCard'
import MobilePreviewModal from '../components/editor/Preview/MobilePreviewModal'
import { ArrowRightIcon, SmartphoneIcon, SparklesIcon } from '../components/common/Icons/Icons'

export default function LandingPage() {
  const { weddingData, updateField, activeGroom, activeBride, activeScenario } = useInvitation()
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const goToEditor = () => navigate(isLoggedIn ? '/editor' : '/login', { state: { from: '/editor' } })

  return (
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-[#E11D48] ring-1 ring-rose-200/70">
            <SparklesIcon className="h-3.5 w-3.5" />
            Vectorial 2D de Estilo Plano
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
            Invitaciones de boda ilustradas en 2D
          </h1>
          <p className="text-base leading-relaxed text-[#6B7280]">
            Combina 14 personajes prediseñados y 9 escenarios animados en estilo vectorial plano, siempre centrados lado
            a lado.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={goToEditor}
              className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-rose-700"
            >
              Crear invitación gratis <ArrowRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm hover:bg-slate-50"
            >
              <SmartphoneIcon className="h-4 w-4 text-[#E11D48]" /> Ver ejemplo móvil
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 sm:p-5">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-bold text-[#111827]">
                {weddingData.brideName} &amp; {weddingData.groomName}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-[#6B7280]">
                {activeScenario.name}
              </span>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-[20px]">
              <FlatVectorScene
                scenarioId={weddingData.scenarioId}
                groom={activeGroom}
                bride={activeBride}
                pose={weddingData.pose}
                showHearts={weddingData.showHearts}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {SCENARIOS.slice(0, 4).map(sc => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => updateField('scenarioId', sc.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${weddingData.scenarioId === sc.id ? 'bg-[#111827] text-white' : 'border border-slate-200 bg-[#F8F9FA] text-[#6B7280]'}`}
                >
                  {sc.name}
                </button>
              ))}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {ANIMATION_MODES.slice(0, 4).map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => updateField('pose', m.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${weddingData.pose === m.id ? 'bg-rose-50 text-[#E11D48]' : 'text-[#6B7280]'}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-center text-2xl font-extrabold text-[#111827]">Prueba los 14 personajes en vivo</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-4">
            {BRIDES.map(b => (
              <CharacterCard
                key={b.id}
                character={b}
                gender="female"
                selected={weddingData.brideId === b.id}
                onSelect={id => updateField('brideId', id)}
                showDesc
              />
            ))}
          </div>
          <div className="flex flex-col items-center justify-center rounded-[22px] bg-[#F8F9FA] p-4 lg:col-span-4">
            <div className="aspect-video w-full overflow-hidden rounded-[18px]">
              <FlatVectorScene
                scenarioId={weddingData.scenarioId}
                groom={activeGroom}
                bride={activeBride}
                pose="holding_hands"
                showHearts
              />
            </div>
            <button
              type="button"
              onClick={goToEditor}
              className="mt-4 w-full rounded-full bg-[#E11D48] py-2.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Usar esta pareja en el Editor
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-4">
            {GROOMS.map(g => (
              <CharacterCard
                key={g.id}
                character={g}
                gender="male"
                selected={weddingData.groomId === g.id}
                onSelect={id => updateField('groomId', id)}
                showDesc
              />
            ))}
          </div>
        </div>
      </section>

      <MobilePreviewModal
        isOpen={mobileOpen}
        data={weddingData}
        groom={activeGroom}
        bride={activeBride}
        onClose={() => setMobileOpen(false)}
      />
    </main>
  )
}
