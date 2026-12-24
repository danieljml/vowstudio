import type { BrideDressStyle } from '../WeddingCanvas/characters/types'

export function BrideBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#b45309]" fill="currentColor">
      <circle cx="12" cy="8.5" r="3.8" fill="#f3c6a5" />
      <path d="M7.5 11.5C7 6.8 9.2 4 12 4s5 2.8 4.5 7.5c0 .7-.4 1.3-.9 1.6V10c0-1.9-1.6-3-3.6-3S8.4 8.1 8.4 10v3.1c-.5-.3-.9-.9-.9-1.6Z" />
      <path d="M7 20c0-3.2 2.2-5.2 5-5.2s5 2 5 5.2Z" fill="#e2e8f0" />
    </svg>
  )
}

export function GroomBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-700" fill="currentColor">
      <circle cx="12" cy="8.5" r="3.6" fill="#e8ba96" />
      <path d="M8.5 7.5C8.5 5 10 3.8 12 3.8s3.5 1.2 3.5 3.7c-.8-.9-2.2-1.2-3.5-1.2s-2.7.3-3.5 1.2Z" fill="#3b2618" />
      <path d="M7 20c0-3.2 2.2-5.2 5-5.2s5 2 5 5.2Z" fill="#1f2937" />
    </svg>
  )
}

export function BrideHairIcon({ variant }: { variant: string }) {
  if (variant === 'updo') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <circle cx="18" cy="8.5" r="5" fill="#2f3542" />
        <path d="M10.5 18c0-5 3.4-8.5 7.5-8.5s7.5 3.5 7.5 8.5c0 4.5-3.4 8.5-7.5 8.5S10.5 22.5 10.5 18Z" fill="#2f3542" />
        <path d="M12.5 18.5c0-3.2 2.4-5.2 5.5-5.2s5.5 2 5.5 5.2c0 3.5-2.4 6.5-5.5 6.5s-5.5-3-5.5-6.5Z" fill="#ffffff" />
      </svg>
    )
  }
  if (variant === 'braid') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <circle cx="11.5" cy="24" r="3" fill="#2f3542" />
        <circle cx="11.2" cy="28" r="2.6" fill="#2f3542" />
        <path d="M10.5 17c0-5.4 3.4-9.5 7.5-9.5s7.5 4.1 7.5 9.5v4h-15v-4Z" fill="#2f3542" />
        <path d="M12.5 17.5c0-3.1 2.4-5.2 5.5-5.2s5.5 2.1 5.5 5.2c0 3.5-2.4 6.5-5.5 6.5s-5.5-3-5.5-6.5Z" fill="#ffffff" />
      </svg>
    )
  }
  if (variant === 'wavy') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <path d="M9.5 16c0-5.5 3.6-9.5 8.5-9.5s8.5 4 8.5 9.5c1.6 2.8.5 5.8 1.5 8.5s-1.5 5.2-3 6H11c-1.5-.8-4-3.3-3-6s-.1-5.7 1.5-8.5Z" fill="#2f3542" />
        <path d="M12.8 17.8c0-3.1 2.3-5.2 5.2-5.2s5.2 2.1 5.2 5.2c0 3.5-2.3 6.2-5.2 6.2s-5.2-2.7-5.2-6.2Z" fill="#ffffff" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8">
      <path d="M9.8 17c0-5.8 3.6-10 8.2-10s8.2 4.2 8.2 10l1.2 12.5H8.6L9.8 17Z" fill="#2f3542" />
      <path d="M12.8 17.8c0-3.1 2.3-5.3 5.2-5.3s5.2 2.2 5.2 5.3c0 3.4-2.3 6.2-5.2 6.2s-5.2-2.8-5.2-6.2Z" fill="#ffffff" />
    </svg>
  )
}

export function GroomHairIcon({ variant }: { variant: string }) {
  if (variant === 'buzz') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <path d="M11 17c0-4.8 3.1-8 7-8s7 3.2 7 8v2.2c0 4.8-3.1 8.8-7 8.8s-7-4-7-8.8V17Z" fill="#f8fafc" stroke="#2f3542" strokeWidth="1.6" />
        <path d="M11.6 15.2c.3-3.6 3-6 6.4-6s6.1 2.4 6.4 6c-1.8-1.4-4-2-6.4-2s-4.6.6-6.4 2Z" fill="#cbd5e1" />
      </svg>
    )
  }
  if (variant === 'quiff') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <path d="M11.2 17.5c0-4 3-7 6.8-7s6.8 3 6.8 7v2c0 4.8-3 8.5-6.8 8.5s-6.8-3.7-6.8-8.5v-2Z" fill="#ffffff" stroke="#2f3542" strokeWidth="1.5" />
        <path d="M10.4 16.5c-.5-4.5 1.8-9.5 6.8-10.2 3.2-.5 6.6.8 8.2 3.5-1.2 1-1.3 4-.7 6.7-1.4-2-3.4-3-6.5-3-3.2 0-6 1.2-7.8 3Z" fill="#2f3542" />
      </svg>
    )
  }
  if (variant === 'wavy') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <path d="M11.2 17.5c0-4 3-7 6.8-7s6.8 3 6.8 7v2c0 4.8-3 8.5-6.8 8.5s-6.8-3.7-6.8-8.5v-2Z" fill="#ffffff" stroke="#2f3542" strokeWidth="1.5" />
        <path d="M10.2 16.8c-1.2-2.6 0-5.4 2-6.8.8-2.2 3.3-3.6 5.8-3.2 2.4-1.2 5.4-.1 6.4 2.4 2 1.2 2.6 4.4 1.2 7.6-1.4-2.4-3.7-3.8-7.6-3.8s-6.2 1.4-7.8 3.8Z" fill="#2f3542" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8">
      <path d="M11.2 17.5c0-4 3-7 6.8-7s6.8 3 6.8 7v2c0 4.8-3 8.5-6.8 8.5s-6.8-3.7-6.8-8.5v-2Z" fill="#ffffff" stroke="#2f3542" strokeWidth="1.5" />
      <path d="M10.4 16.5c0-5 3.2-9 7.6-9s7.6 4 7.6 9c-1.8-2.6-4.2-3.7-7.6-3.7s-5.8 1.1-7.6 3.7Z" fill="#2f3542" />
      <path d="M11 19.2c0 5.5 3.1 9.5 7 9.5s7-4 7-9.5h-2.1c-.4 3.4-2 5.3-4.9 5.3s-4.5-1.9-4.9-5.3H11Z" fill="#2f3542" />
      <ellipse cx="18" cy="23.6" rx="2.6" ry="1.3" fill="#ffffff" />
    </svg>
  )
}

export function DressStyleIcon({ style }: { style: BrideDressStyle }) {
  if (style === 'mermaid') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M9.5 4h5l-1 5c1 2.2 1.2 4.8.2 7.5 1.3 1.4 2.4 2.6 2.8 4H7.5c.4-1.4 1.5-2.6 2.8-4-1-2.7-.8-5.3.2-7.5l-1-5Z" strokeLinejoin="round" />
      </svg>
    )
  }
  if (style === 'princess') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M9.5 4h5l-1 5c3.2 1.5 5.5 5.4 6 11.5h-15c.5-6.1 2.8-10 6-11.5l-1-5Z" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M9.5 4h5l-1 5 4.2 11.5H6.3L10.5 9l-1-5Z" strokeLinejoin="round" />
    </svg>
  )
}

export function ShuffleIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h2.6c1.5 0 2.8.8 3.6 2l1.6 2.5c.8 1.2 2.1 2 3.6 2H17" />
      <path d="M14.5 10l2.5 2.5-2.5 2.5" />
      <path d="M3 14h2.6c1.5 0 2.8-.8 3.6-2l.4-.6" />
      <path d="M12.4 7.4c.7-.9 1.7-1.4 2.8-1.4H17" />
      <path d="M14.5 3.5L17 6l-2.5 2.5" />
    </svg>
  )
}