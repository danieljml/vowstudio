/**
 * Aclara (factor > 0) u oscurece (factor < 0) un color hexadecimal de forma
 * proporcional, conservando el subtono en pieles claras u oscuras.
 * Si recibe una variable CSS o formato no hex, devuelve el valor sin cambios.
 */
export function shiftHexLightness(color: string, factor: number): string {
  const clean = color.trim().replace('#', '')
  const hex =
    clean.length === 3
      ? clean
          .split('')
          .map(ch => ch + ch)
          .join('')
      : clean

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return color
  }

  const adjust = (channel: number) => {
    const next = factor >= 0 ? channel + (255 - channel) * factor : channel * (1 + factor)
    return Math.min(255, Math.max(0, Math.round(next)))
      .toString(16)
      .padStart(2, '0')
  }

  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)

  return `#${adjust(r)}${adjust(g)}${adjust(b)}`
}