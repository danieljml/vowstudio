import type { ComponentType } from 'react'
import type { GroomHairProps } from '../../types'
import { SlickHair } from './SlickHair'

export const GROOM_HAIR_STYLES: Record<string, ComponentType<GroomHairProps>> = {
  slick: SlickHair,
}

export function getGroomHairStyle(style: string): ComponentType<GroomHairProps> {
  return GROOM_HAIR_STYLES[style] ?? SlickHair
}