import { useId } from 'react'

export function LogoMark({ size = 40, className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Clickvorix mark"
    >
      <defs>
        <linearGradient id={`cv-${id}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#cv-${id})`} />
      <path d="M16 20 L32 46 L48 20" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="16" r="5" fill="#a3e635" />
      <circle cx="48" cy="16" r="9" fill="none" stroke="#a3e635" strokeOpacity=".55" strokeWidth="1.6" />
    </svg>
  )
}

/** variant 'light' = for dark backgrounds (white wordmark); 'color' = for light backgrounds. */
export default function Logo({ variant = 'light', size = 40, className = '' }) {
  const first = variant === 'light' ? 'text-white' : 'text-[#14102a]'
  const second = variant === 'light' ? 'from-[#c4b5fd] to-[#f472b6]' : 'from-[#7c3aed] to-[#db2777]'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} role="img" aria-label="Clickvorix">
      <LogoMark size={size} />
      <span
        aria-hidden="true"
        className="font-display font-bold leading-none tracking-tight"
        style={{ fontSize: size * 0.5 }}
      >
        <span className={first}>click</span>
        <span className={`bg-gradient-to-r ${second} bg-clip-text text-transparent`}>vorix</span>
      </span>
    </span>
  )
}
