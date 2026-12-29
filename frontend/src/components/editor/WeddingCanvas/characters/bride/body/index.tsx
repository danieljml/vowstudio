import type { ComponentType } from 'react'
import type { ResolvedBrideAppearance } from '../../types'
import { NormalBody } from './NormalBody'

export interface BrideBodyProps {
  appearance: ResolvedBrideAppearance
  shoulderW?: number
}

export const BRIDE_BODY_STYLES: Record<string, ComponentType<BrideBodyProps>> = {
  normal: NormalBody,
}

export function getBrideBodyStyle(body: string): ComponentType<BrideBodyProps> {
  return BRIDE_BODY_STYLES[body] ?? NormalBody
}
