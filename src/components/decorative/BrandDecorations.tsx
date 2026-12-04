import { cn } from '@/lib/utils'

export function GlossyHeart({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 60"
      fill="none"
      aria-hidden="true"
      className={cn('drop-shadow-[0_8px_14px_rgba(225,29,122,0.32)]', className)}
    >
      <defs>
        <radialGradient id="maylovHeartGrad" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FF6AA9" />
          <stop offset="55%" stopColor="#E11D7A" />
          <stop offset="100%" stopColor="#9D1154" />
        </radialGradient>
      </defs>
      <path
        d="M32 54.5C32 54.5 7 39.2 7 20.6C7 12.1 13.7 5.5 21.8 5.5C26.7 5.5 30.8 8 32 11.4C33.2 8 37.3 5.5 42.2 5.5C50.3 5.5 57 12.1 57 20.6C57 39.2 32 54.5 32 54.5Z"
        fill="url(#maylovHeartGrad)"
      />
      <ellipse cx="21.5" cy="15.5" rx="5.5" ry="3" transform="rotate(-28 21.5 15.5)" fill="white" fillOpacity="0.35" />
    </svg>
  )
}

export function GoldenStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('drop-shadow-[0_6px_12px_rgba(217,164,65,0.35)]', className)}
    >
      <defs>
        <linearGradient id="maylovStarGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="50%" stopColor="#F0B43A" />
          <stop offset="100%" stopColor="#CC891D" />
        </linearGradient>
      </defs>
      <path
        d="M32 5.5L39.6 22.1L57.7 24.3L44.3 36.8L47.9 54.8L32 45.8L16.1 54.8L19.7 36.8L6.3 24.3L24.4 22.1L32 5.5Z"
        fill="url(#maylovStarGrad)"
        stroke="#F6CA65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HandDrawnHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 38.5C18.5 34.4 7.5 26 7.5 15.8C7.5 10.6 11.6 6.8 16.2 6.8C19.6 6.8 22.3 8.9 23.8 11.7C25.5 8.8 28.4 6.6 32 6.6C36.8 6.6 40.5 10.4 40.5 15.6C40.5 26.2 29.2 34.6 24 38.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SparkleFour({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function SwirlDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 34C24 34 38 14 54 14C66 14 66 28 54 28C44 28 45 11 64 11C84 11 96 28 114 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
