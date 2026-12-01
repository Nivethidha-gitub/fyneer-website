/** The FyneerFlow "F" mark, from the product brand design (indigo F, orange dot). */
const PATH = 'M0 307V113A113 113 0 0 1 113 0H273V64H113A50 50 0 0 0 63 114V140H186V202H63V307Z'

export function Mark({ white = false, size = 34 }: { white?: boolean; size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 281 307" height={size} width={(size * 281) / 307} focusable="false">
      <path d={PATH} fill={white ? '#fff' : '#3432CC'} />
      <circle cx="250" cy="171" r="31" fill="#FF5B27" />
    </svg>
  )
}

/** Logo: the mark, then "FYNEER" with two dots over "Flow". */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span className={`logo ${tone}`} aria-label="FyneerFlow">
      <Mark white={tone === 'dark'} size={38} />
      <span className="logo-stack" aria-hidden="true">
        <span className="logo-cap">FYNEER <i /><i /></span>
        <span className="logo-word">Flow</span>
      </span>
    </span>
  )
}
