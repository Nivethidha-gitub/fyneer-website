import { prefersReduced } from '../lib'

/* Connected-systems map for the Solutions section.
   Selecting a solution lights up the systems it touches. */

type N = { id: string; label: string; sub: string; x: number; y: number }
export const NODES: N[] = [
  { id: 'web', label: 'Web app', sub: 'Portals and sites', x: 100, y: 70 },
  { id: 'mobile', label: 'Mobile app', sub: 'Android and iOS', x: 100, y: 175 },
  { id: 'crm', label: 'CRM', sub: 'Customer records', x: 100, y: 280 },
  { id: 'pay', label: 'Payments', sub: 'Checkout and billing', x: 100, y: 385 },
  { id: 'erp', label: 'ERP', sub: 'Finance and stock', x: 580, y: 70 },
  { id: 'docs', label: 'Documents', sub: 'Invoices and forms', x: 580, y: 175 },
  { id: 'bots', label: 'UiPath robots', sub: 'Automation', x: 580, y: 280 },
  { id: 'mail', label: 'Email', sub: 'Inbox and alerts', x: 580, y: 385 },
  { id: 'data', label: 'Data and reports', sub: 'Dashboards', x: 340, y: 40 },
  { id: 'mon', label: 'Monitoring', sub: 'Alerts and uptime', x: 190, y: 500 },
  { id: 'srv', label: 'Servers', sub: 'Cloud and Linux', x: 340, y: 500 },
  { id: 'bak', label: 'Backups', sub: 'Recovery', x: 490, y: 500 },
]
const HUB = { x: 340, y: 270 }
const W = 132
const Hn = 46

function linkPath(n: N) {
  const dx = n.x - HUB.x
  if (Math.abs(dx) > 150) {
    const mx = (HUB.x + n.x) / 2
    return `M${HUB.x} ${HUB.y} C${mx} ${HUB.y} ${mx} ${n.y} ${n.x} ${n.y}`
  }
  const ey = n.y > HUB.y ? n.y - Hn / 2 : n.y + Hn / 2
  return `M${HUB.x} ${HUB.y} L${n.x} ${ey}`
}

export function NetworkMap({ active }: { active: string[] }) {
  const reduce = prefersReduced()
  return (
    <svg viewBox="0 0 680 560" className="net" role="img" aria-label="Map of connected business systems around the Fyneer platform">
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2563EB" stopOpacity=".55" />
          <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="net-links">
        {NODES.map((n) => (
          <path key={n.id} d={linkPath(n)} className={active.includes(n.id) ? 'on' : ''} />
        ))}
      </g>
      {!reduce &&
        NODES.filter((n) => active.includes(n.id)).map((n, i) => (
          <circle key={`${n.id}-p`} r="3.5" className="net-pulse">
            <animateMotion dur={`${2.4 + (i % 3) * 0.4}s`} repeatCount="indefinite" path={linkPath(n)} />
          </circle>
        ))}
      <circle cx={HUB.x} cy={HUB.y} r="120" fill="url(#hubGlow)" />
      <circle cx={HUB.x} cy={HUB.y} r="62" className="net-ring" />
      <circle cx={HUB.x} cy={HUB.y} r="46" className="net-hub" />
      <path d={`M${HUB.x - 14} ${HUB.y + 16}V${HUB.y - 16}h26v8h-17v5h13v8h-13v10z`} fill="#fff" />
      <text x={HUB.x} y={HUB.y + 88} className="net-hubt">Fyneer platform</text>
      {NODES.map((n) => {
        const on = active.includes(n.id)
        return (
          <g key={n.id} transform={`translate(${n.x - W / 2} ${n.y - Hn / 2})`} className={`net-node${on ? ' on' : ''}`}>
            <rect width={W} height={Hn} rx="8" />
            <circle cx="16" cy={Hn / 2} r="4" />
            <text x="30" y="20" className="nt">{n.label}</text>
            <text x="30" y="34" className="ns">{n.sub}</text>
          </g>
        )
      })}
    </svg>
  )
}
