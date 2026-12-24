import { BASE_HEIGHT_CM, GROUND_Y, MAX_HEIGHT_SCALE, MIN_HEIGHT_SCALE } from '../characters/defaults'
import type { CharacterBuild, CharacterMetrics } from './types'

const BUILD_METRICS: Record<string, CharacterMetrics> = {
  slim: { shoulderW: 34, cheekRx: 26, skirtW: 50 },
  regular: { shoulderW: 40, cheekRx: 28, skirtW: 56 },
  robusto: { shoulderW: 46, cheekRx: 28, skirtW: 62 },
  gordito: { shoulderW: 44, cheekRx: 31, skirtW: 64 },
}

export function getCharacterMetrics(build: CharacterBuild): CharacterMetrics {
  return BUILD_METRICS[build] ?? BUILD_METRICS.regular
}

export function getHeightScale(heightCm: number): number {
  const raw = heightCm / BASE_HEIGHT_CM
  return Number(Math.min(MAX_HEIGHT_SCALE, Math.max(MIN_HEIGHT_SCALE, raw)).toFixed(3))
}

/** Escala manteniendo los pies clavados en la línea del suelo (GROUND_Y) */
export function getGroundedScaleTransform(heightCm: number): string | undefined {
  const scale = getHeightScale(heightCm)
  if (scale === 1) return undefined
  return `translate(0, ${GROUND_Y}) scale(${scale}) translate(0, ${-GROUND_Y})`
}

export function createScaler(cheekRx: number) {
  const s = cheekRx / 28
  return (x: number) => Number((x * s).toFixed(1))
}