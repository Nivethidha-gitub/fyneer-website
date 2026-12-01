export function Drop({ size = 34 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <defs><linearGradient id="wow-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2fd0ee" /><stop offset="1" stopColor="#0b63b8" /></linearGradient></defs>
      <path d="M32 4C32 4 12 26 12 40a20 20 0 0 0 40 0C52 26 32 4 32 4Z" fill="url(#wow-g)" />
      <path d="M22 41a10 10 0 0 0 8 9" stroke="#fff" strokeOpacity=".75" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** Text logo. Replace with the official Water'O'Water logo file when it is supplied (see README). */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span className={`logo ${tone}`} aria-label="Water'O'Water">
      <Drop />
      <span className="logo-word" aria-hidden="true">Water<b>&rsquo;O&rsquo;</b>Water</span>
    </span>
  )
}
