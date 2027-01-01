import type { ComponentType } from 'react'
import type { ResolvedBrideAppearance } from '../../types'
import { MermaidDress } from './MermaidDress.'

export interface BrideDressProps {
  appearance: ResolvedBrideAppearance
  shoulderw?: number
  extendInnerArm?: boolean
}

export const BRIDE_DRESS_STYLES: Record<string, ComponentType<BrideDressProps>> = {
  mermaid: MermaidDress,
}

export function getBrideDressStyle(style: string): ComponentType<BrideDressProps> {
  return BRIDE_DRESS_STYLES[style] ?? MermaidDress
}
