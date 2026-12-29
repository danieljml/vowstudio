import type { ComponentType } from 'react'
import type { CharacterHairProps } from '../../types'
import { UpDoHair } from './UpDoHair'

export const BRIDE_HAIR_STYLES: Record<string, ComponentType<CharacterHairProps>> = {
  updo: UpDoHair,
}

export function getBrideHairStyle(style: string): ComponentType<CharacterHairProps> {
  return BRIDE_HAIR_STYLES[style] ?? UpDoHair
}