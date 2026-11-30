import { useId } from 'react'

/* Custom isometric illustration: an exploded view of a layered technology platform.
   Pure SVG, drawn from a tiny isometric projection helper. */

const C = Math.cos(Math.PI / 6)
type V = [number, number, number]
const pt = ([x, y, z]: V): [number, number] => [(x - y) * C, (x + y) * 0.5 - z]
const str = (v: V) => pt(v).map((n) => n.toFixed(1)).join(',')
const poly = (v: V[]) => v.map(str).join(' ')

type Col = { t: string; l: string; r: string; s: string }
const SLAB: Col = { t: 'rgba(37,99,235,.18)', l: 'rgba(13,26,54,.94)', r: 'rgba(7,14,32,.96)', s: 'rgba(96,165,250,.55)' }
const BL: Col = { t: 'rgba(59,130,246,.6)', l: 'rgba(20,45,100,.96)', r: 'rgba(12,28,70,.98)', s: 'rgba(147,197,253,.65)' }
const CY: Col = { t: 'rgba(34,211,238,.55)', l: 'rgba(10,70,95,.96)', r: 'rgba(8,48,70,.98)', s: 'rgba(103,232,249,.75)' }
const CORE: Col = { t: '#3B82F6', l: '#1D4ED8', r: '#1B3A93', s: 'rgba(191,219,254,.9)' }

function Box({ x, y, z, w, d, h, c }: { x: number; y: number; z: number; w: number; d: number; h: number; c: Col }) {
  return (
    <g stroke={c.s} strokeWidth="1" strokeLinejoin="round">
      <polygon points={poly([[x, y + d, z], [x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z]])} fill={c.l} />
      <polygon points={poly([[x + w, y, z], [x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z]])} fill={c.r} />
      <polygon points={poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c.t} />
    </g>
  )
}

type Chip = [number, number, number, number, number, 'b' | 'c']
const SLABS: { z: number; chips: Chip[] }[] = [
  { z: 0, chips: [[28, 30, 52, 52, 8, 'b'], [96, 28, 40, 40, 8, 'c'], [150, 40, 44, 44, 8, 'b'], [40, 120, 60, 56, 8, 'c'], [124, 118, 70, 64, 8, 'b']] },
  { z: 84, chips: [[30, 30, 36, 36, 12, 'b'], [92, 30, 36, 36, 12, 'c'], [154, 30, 36, 36, 12, 'b'], [30, 92, 36, 36, 12, 'c'], [92, 92, 36, 36, 12, 'b'], [154, 92, 36, 36, 12, 'c'], [30, 154, 36, 36, 12, 'b'], [92, 154, 36, 36, 12, 'b'], [154, 154, 36, 36, 12, 'c']] },
  { z: 168, chips: [[24, 28, 90, 56, 5, 'b'], [128, 28, 68, 56, 5, 'c'], [24, 102, 60, 84, 5, 'c'], [98, 102, 98, 84, 5, 'b']] },
]
const SIZE = 220
const H = 14

function Grid({ z }: { z: number }) {
  const lines: string[] = []
  for (let i = 1; i < 5; i++) {
    const k = (SIZE / 5) * i
    const a = pt([0, k, z]), b = pt([SIZE, k, z]), c = pt([k, 0, z]), d = pt([k, SIZE, z])
    lines.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${d[0].toFixed(1)} ${d[1].toFixed(1)}`)
  }
  return <path d={lines.join('')} stroke="rgba(148,163,184,.14)" strokeWidth="1" fill="none" />
}

export function IsoStack() {
  const id = useId().replace(/:/g, '')
  const mid = SIZE / 2
  const cz = 250

  return (
    <svg viewBox="-230 -300 460 560" className="iso" role="img" aria-label="Illustration of a layered technology platform: experience, services and automation layers feeding a single business core">
      <defs>
        <radialGradient id={`${id}-ground`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2563EB" stopOpacity=".38" />
          <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#22D3EE" stopOpacity=".55" />
          <stop offset=".45" stopColor="#2563EB" stopOpacity=".25" />
          <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="0" cy={mid + 20} rx="250" ry="120" fill={`url(#${id}-ground)`} />
      <ellipse cx="0" cy={mid + 20} rx="215" ry="104" fill="none" stroke="rgba(96,165,250,.16)" />
      <ellipse cx="0" cy={mid + 20} rx="165" ry="80" fill="none" stroke="rgba(96,165,250,.12)" strokeDasharray="3 7" />

      {SLABS.map((s, i) => (
        <g key={s.z} className={`iso-slab iso-slab-${i}`}>
          <Box x={0} y={0} z={s.z} w={SIZE} d={SIZE} h={H} c={SLAB} />
          <Grid z={s.z + H} />
          {[...s.chips]
            .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
            .map((c, k) => (
              <Box key={k} x={c[0]} y={c[1]} z={s.z + H} w={c[2]} d={c[3]} h={c[4]} c={c[5] === 'c' ? CY : BL} />
            ))}
          {i < 2 && (
            <line x1="0" x2="0" y1={mid - (s.z + H + 12)} y2={mid - (s.z + 84)} className="iso-beam" />
          )}
        </g>
      ))}

      <line x1="0" x2="0" y1={mid - (168 + H + 6)} y2={mid - cz} className="iso-beam" />
      <circle cx="0" cy={mid - cz - 40} r="150" fill={`url(#${id}-core)`} className="iso-glow" />
      <g className="iso-core">
        <Box x={mid - 42} y={mid - 42} z={cz} w={84} d={84} h={84} c={CORE} />
        <polygon
          points={poly([[mid - 20, mid - 20, cz + 84.5], [mid + 20, mid - 20, cz + 84.5], [mid + 20, mid + 20, cz + 84.5], [mid - 20, mid + 20, cz + 84.5]])}
          fill="rgba(255,255,255,.92)"
        />
        <polygon
          points={poly([[mid - 8, mid - 8, cz + 85], [mid + 8, mid - 8, cz + 85], [mid + 8, mid + 8, cz + 85], [mid - 8, mid + 8, cz + 85]])}
          fill="#2563EB"
        />
      </g>
    </svg>
  )
}
