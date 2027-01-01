import type { ComponentType } from 'react'
import type { ResolvedGroomAppearance } from '../../types'
import { NormalBody } from './NormalBody'

export interface GroomBodyProps {
  appearance: ResolvedGroomAppearance
  shoulderw?: number
}

const NormalBodyAdapter: ComponentType<GroomBodyProps> = ({ appearance }) => (
  <NormalBody skinColor={appearance.skinColor} />
)

export const GROOM_BODY_STYLES: Record<string, ComponentType<GroomBodyProps>> = {
  normal: NormalBodyAdapter,
}

export function getGroomBodyStyle(body: string): ComponentType<GroomBodyProps> {
  return GROOM_BODY_STYLES[body] ?? NormalBodyAdapter
}
