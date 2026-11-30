/**
 * Fyneer logo (concept 6, "Bold & Progressive"): a swept F ribbon in two blues, a thin divider,
 * a wide geometric FYNEER wordmark and a blue and orange dot pair.
 * tone="on-dark" gives a white wordmark, tone="on-light" a navy one.
 */
export function LogoMark({ size = 36, dot = false, onDark = false }: { size?: number; dot?: boolean; onDark?: boolean }) {
  const stem = onDark ? ['#7DD3FC', '#3B82F6'] : ['#2563EB', '#1E3A8A']
  const mid = onDark ? ['#60A5FA', '#2563EB'] : ['#2F7BF5', '#1E40AF']
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className="logo-mark">
      <defs>
        <linearGradient id={`lg-a-${onDark ? 'd' : 'l'}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#38BDF8" /><stop offset="1" stopColor="#2563EB" /></linearGradient>
        <linearGradient id={`lg-b-${onDark ? 'd' : 'l'}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={mid[0]} /><stop offset="1" stopColor={mid[1]} /></linearGradient>
        <linearGradient id={`lg-c-${onDark ? 'd' : 'l'}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={stem[0]} /><stop offset="1" stopColor={stem[1]} /></linearGradient>
      </defs>
      <path d="M20 6C32 4 46 3 58 5 52 12 44 16 32 17L16 18C14 18 12 17 12 15 12 10 15 7 20 6Z" fill={`url(#lg-a-${onDark ? 'd' : 'l'})`} />
      <path d="M17 24C26 22 36 21 46 22 42 28 35 31 26 32L16 33Z" fill={`url(#lg-b-${onDark ? 'd' : 'l'})`} />
      <path d="M12 15C13 21 13 26 12 33 11 42 8 50 3 58 2 59 3 60 5 59 14 55 20 48 22 40 23 34 23 26 22 18L16 18C14 18 12 17 12 15Z" fill={`url(#lg-c-${onDark ? 'd' : 'l'})`} />
      {dot && <circle cx="52" cy="50" r="6" fill="#F97316" />}
    </svg>
  )
}

export function Logo({ tone = 'on-dark', size = 44 }: { tone?: 'on-dark' | 'on-light'; size?: number }) {
  return (
    <span className={`logo ${tone}`} aria-label="Fyneer">
      <LogoMark size={size} onDark={tone === 'on-dark'} />
      <span className="logo-rule" aria-hidden="true" />
      <span className="logo-word" aria-hidden="true">FYNEER</span>
      <span className="logo-dots" aria-hidden="true"><i /><i /></span>
    </span>
  )
}
