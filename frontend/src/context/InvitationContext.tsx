import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react'
import { GROOMS, BRIDES } from '../data/characters'
import { SCENARIOS, DEFAULT_WEDDING_DATA } from '../data/scenarios'
import { invitationService } from '../services/invitationService'
import type { BrideCharacter, GroomCharacter } from '../types/character'
import type { Scenario } from '../types/scenario'
import type { WeddingData } from '../types/invitation'

interface InvitationContextValue {
  weddingData: WeddingData
  updateField: <K extends keyof WeddingData>(key: K, value: WeddingData[K]) => void
  resetWeddingData: () => void
  activeGroom: GroomCharacter
  activeBride: BrideCharacter
  activeScenario: Scenario
  savedNotice: boolean
}

const InvitationContext = createContext<InvitationContextValue | undefined>(undefined)

export function InvitationProvider({ children }: { children: React.ReactNode }) {
  const [weddingData, setWeddingData] = useState<WeddingData>(() => {
    const draft = invitationService.loadDraft()
    return {
      ...draft,
      brideOverrides: draft?.brideOverrides ?? {},
      groomOverrides: draft?.groomOverrides ?? {},
    }
  })
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    invitationService.saveDraft(weddingData)
    setSavedNotice(true)
    const timer = window.setTimeout(() => setSavedNotice(false), 1500)
    return () => window.clearTimeout(timer)
  }, [weddingData])

  const updateField = useCallback(<K extends keyof WeddingData>(key: K, value: WeddingData[K]) => {
    setWeddingData(prev => ({ ...prev, [key]: value }))
  }, [])

  const resetWeddingData = useCallback(() => {
    setWeddingData({
      ...DEFAULT_WEDDING_DATA,
      brideOverrides: {},
      groomOverrides: {},
    })
  }, [])

  const activeGroom = useMemo(() => GROOMS.find(g => g.id === weddingData.groomId) || GROOMS[2], [weddingData.groomId])
  const activeBride = useMemo(() => BRIDES.find(b => b.id === weddingData.brideId) || BRIDES[2], [weddingData.brideId])
  const activeScenario = useMemo(
    () => SCENARIOS.find(s => s.id === weddingData.scenarioId) || SCENARIOS[0],
    [weddingData.scenarioId],
  )

  return (
    <InvitationContext.Provider
      value={{
        weddingData,
        updateField,
        resetWeddingData,
        activeGroom,
        activeBride,
        activeScenario,
        savedNotice,
      }}
    >
      {children}
    </InvitationContext.Provider>
  )
}

export function useInvitation() {
  const ctx = useContext(InvitationContext)
  if (!ctx) throw new Error('useInvitation debe usarse dentro de InvitationProvider')
  return ctx
}
