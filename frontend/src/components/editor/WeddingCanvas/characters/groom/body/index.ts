import type { ComponentType } from 'react'
import type { ResolvedGroomAppearance } from '../../types'
import { NormalBody } from './NormalBody'

export interface GroomBodyProps {
  appearance: ResolvedGroomAppearance
  shoulderW?: number
}

export const GROOM_BODY_STYLES: Record<string, ComponentType<GroomBodyProps>> = {
  normal: NormalBody,
}

export function getGroomBodyStyle(body: string): ComponentType<GroomBodyProps> {
  return GROOM_BODY_STYLES[body] ?? NormalBody
}
