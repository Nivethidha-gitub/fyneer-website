import { useId } from 'react'
import {
  Activity, BarChart3, Bell, Check, Download, LayoutDashboard, LifeBuoy, Search,
  ShoppingCart, Workflow, WifiOff, type LucideIcon,
} from 'lucide-react'

/* All mockups are illustrative concepts with sample data. They are themeable
   through CSS variables (.m.dark / .m.light) and drawn at a fixed design width,
   then scaled with <Fit>. */

export type Theme = 'dark' | 'light'

function smooth(pts: number[], w: number, h: number, pad = 4) {
  const max = Math.max(...pts), min = Math.min(...pts)
  const xs = pts.map((_, i) => (i / (pts.length - 1)) * w)
  const ys = pts.map((v) => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2))
  let d = `M${xs[0].toFixed(1)} ${ys[0].toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    const cx = ((xs[i - 1] + xs[i]) / 2).toFixed(1)
    d += ` C${cx} ${ys[i - 1].toFixed(1)} ${cx} ${ys[i].toFixed(1)} ${xs[i].toFixed(1)} ${ys[i].toFixed(1)}`
  }
  return { line: d, area: `${d} L${w} ${h} L0 ${h} Z` }
}

function Spark({ data, w = 90, h = 30 }: { data: number[]; w?: number; h?: number }) {
  const id = useId().replace(/:/g, '')
  const { line, area } = smooth(data, w, h)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="spark" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--m-accent)', stopOpacity: 0.32 }} />
          <stop offset="1" style={{ stopColor: 'var(--m-accent)', stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} className="ln" />
    </svg>
  )
}

const Chrome = ({ url }: { url: string }) => (
  <div className="m-chrome" aria-hidden="true">
    <i /><i /><i />
    <span className="m-url">{url}</span>
  </div>
)

/* ---------- operations console ---------- */
const CN_NAV: [LucideIcon, string][] = [
  [LayoutDashboard, 'Overview'], [ShoppingCart, 'Orders'], [Workflow, 'Automation'], [BarChart3, 'Reports'], [LifeBuoy, 'Support'],
]
const KPIS = [
  { l: 'Orders processed', v: '12,840', d: '+12.4%', s: [20, 26, 24, 34, 30, 44, 40, 56] },
  { l: 'Automation runs', v: '3,206', d: '+8.1%', s: [30, 28, 36, 34, 42, 40, 52, 58] },
  { l: 'Avg. response', v: '1.2 s', d: '-18%', s: [60, 52, 56, 44, 46, 36, 34, 28] },
  { l: 'Open issues', v: '3', d: '-40%', s: [50, 46, 52, 40, 36, 30, 26, 20] },
]
const ROWS = [
  ['#4821', 'Approved', 'Automation', '2 s'],
  ['#4820', 'In review', 'Operations', '4 min'],
  ['#4819', 'Approved', 'Automation', '2 s'],
  ['#4818', 'Shipped', 'Warehouse', '1 h'],
]

export function ConsoleMock({ theme = 'dark' }: { theme?: Theme }) {
  const id = useId().replace(/:/g, '')
  const chart = smooth([22, 30, 26, 38, 34, 46, 42, 58, 52, 66, 62, 78], 420, 140)
  return (
    <div className={`m console ${theme}`} role="img" aria-label="Illustrative operations dashboard">
      <Chrome url="operations.example.com" />
      <div className="cn">
        <aside className="cn-side">
          <div className="cn-brand"><b />Operations</div>
          {CN_NAV.map(([Icon, t], i) => (
            <span key={t} className={i === 0 ? 'on' : ''}><Icon size={14} />{t}</span>
          ))}
        </aside>
        <div className="cn-main">
          <div className="cn-top">
            <h4>Overview</h4>
            <span className="cn-search"><Search size={12} />Search orders</span>
            <span className="cn-bell"><Bell size={13} /></span>
          </div>
          <div className="cn-kpis">
            {KPIS.map((k) => (
              <div key={k.l}>
                <small>{k.l}</small>
                <b>{k.v}</b>
                <em>{k.d}</em>
                <Spark data={k.s} />
              </div>
            ))}
          </div>
          <div className="cn-mid">
            <div className="cn-chart">
              <header>Throughput <em>Last 12 weeks</em></header>
              <svg viewBox="0 0 420 140" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" style={{ stopColor: 'var(--m-accent)', stopOpacity: 0.3 }} />
                    <stop offset="1" style={{ stopColor: 'var(--m-accent)', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>
                {[35, 70, 105].map((y) => <line key={y} x1="0" x2="420" y1={y} y2={y} className="grid" />)}
                <path d={chart.area} fill={`url(#${id})`} />
                <path d={chart.line} className="ln" />
              </svg>
            </div>
            <div className="cn-queue">
              <header>Automation queue</header>
              {[['Invoice intake', 86], ['Order sync', 62], ['Report build', 34]].map(([t, p]) => (
                <div key={t as string} className="q">
                  <span>{t}</span><i><u style={{ width: `${p}%` }} /></i>
                </div>
              ))}
            </div>
          </div>
          <table className="cn-table">
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  <td><span className={`pill ${r[1] === 'In review' ? 'warn' : 'ok'}`}>{r[1]}</span></td>
                  <td>{r[2]}</td>
                  <td>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ---------- mobile app ---------- */
export function PhoneMock({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m phone ${theme}`} role="img" aria-label="Illustrative mobile app">
      <div className="ph-notch" />
      <div className="ph-status"><span>9:41</span><span>5G</span></div>
      <div className="ph-head"><small>Good morning</small><b>Today's deliveries</b></div>
      <div className="ph-hero">
        <small>On route</small>
        <b>18 <u>of 24</u></b>
        <i><u style={{ width: '75%' }} /></i>
      </div>
      {[['Order #2041', '10:30', 'Done'], ['Order #2042', '11:15', 'Next'], ['Order #2043', '12:00', 'Queued']].map(([a, t, s], i) => (
        <div className="ph-row" key={a}>
          <span className={`dot d${i}`} />
          <p><b>{a}</b><small>{t}</small></p>
          <em>{s}</em>
        </div>
      ))}
      <div className="ph-tabs"><i className="on" /><i /><i /><i /></div>
    </div>
  )
}

/* ---------- automation flow ---------- */
const FLOW = [
  { x: 14, y: 82, t: 'Invoice received', s: 'Email trigger' },
  { x: 176, y: 22, t: 'Extract fields', s: 'Document AI' },
  { x: 176, y: 142, t: 'Validate rules', s: '3 checks' },
  { x: 338, y: 82, t: 'Post to ERP', s: 'Robot action' },
]
export function FlowMock({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m flow ${theme}`} role="img" aria-label="Illustrative automation workflow">
      <div className="m-bar"><i /><i /><i /><span>Invoice automation</span><em className="live"><u />Running</em></div>
      <svg viewBox="0 0 480 206" className="flow-svg" aria-hidden="true">
        <g className="flow-links">
          <path d="M142 104C160 104 158 44 176 44" />
          <path d="M142 104C160 104 158 164 176 164" />
          <path d="M304 44C322 44 320 104 338 104" />
          <path d="M304 164C322 164 320 104 338 104" />
        </g>
        {FLOW.map((n) => (
          <g key={n.t} transform={`translate(${n.x} ${n.y})`}>
            <rect width="128" height="44" rx="9" className="fl-node" />
            <rect x="9" y="11" width="22" height="22" rx="6" className="fl-ico" />
            <circle cx="20" cy="22" r="3.5" className="fl-dot" />
            <text x="39" y="20" className="fl-t">{n.t}</text>
            <text x="39" y="33" className="fl-s">{n.s}</text>
          </g>
        ))}
      </svg>
      <div className="flow-foot"><span><b>42</b> invoices processed</span><span><b>0</b> manual entries</span></div>
    </div>
  )
}

/* ---------- api ---------- */
export function ApiMock() {
  return (
    <div className="m api dark" role="img" aria-label="Illustrative API request and response">
      <div className="m-bar"><i /><i /><i /><span>orders.api</span><em className="ok">201 Created</em></div>
      <pre aria-hidden="true">
        <span className="c">// POST /v1/orders</span>{'\n'}
        <span className="k">await</span> api.<span className="f">post</span>(<span className="s">'/v1/orders'</span>, {'{'}{'\n'}
        {'  '}customer: <span className="s">'cus_204'</span>,{'\n'}
        {'  '}items: [<span className="n">3</span>],{'\n'}
        {'  '}sync: <span className="s">'erp'</span>{'\n'}
        {'}'}){'\n\n'}
        <span className="c">// 184 ms</span>{'\n'}
        {'{ '}<span className="p">"id"</span>: <span className="s">"ord_4821"</span>, <span className="p">"status"</span>: <span className="s">"approved"</span> {'}'}
      </pre>
    </div>
  )
}

/* ---------- monitoring ---------- */
const bars = (seed: number, warn: number[] = []) =>
  Array.from({ length: 36 }, (_, i) => (warn.includes(i) ? 'warn' : (i * seed) % 29 === 0 && i > 0 ? 'ok2' : 'ok'))
const SERVICES = [
  ['Web app', bars(7)], ['API', bars(11, [22])], ['Database', bars(5)], ['Robots', bars(13, [9, 10])],
] as const
export function MonitorMock({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`m monitor ${theme}`} role="img" aria-label="Illustrative monitoring dashboard">
      <div className="mo-top"><span className="live"><u />All systems operational</span><Activity size={14} /></div>
      {SERVICES.map(([name, b]) => (
        <div className="mo-row" key={name}>
          <span>{name}</span>
          <div className="mo-bars">{b.map((s, i) => <i key={i} className={s} />)}</div>
        </div>
      ))}
    </div>
  )
}

/* ---------- pwa ---------- */
export function PwaMock({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`m pwa ${theme}`} role="img" aria-label="Illustrative progressive web app with install prompt and offline mode">
      <div className="m-chrome" aria-hidden="true">
        <i /><i /><i /><span className="m-url">field.example.com</span>
        <span className="pwa-inst"><Download size={12} /></span>
      </div>
      <div className="pwa-body">
        <div className="pwa-off"><WifiOff size={13} />Offline · 3 changes will sync</div>
        <h5>Site visits</h5>
        {[['Pump inspection', 'Synced'], ['Meter reading', 'Queued'], ['Site report', 'Queued']].map(([t, s], i) => (
          <div className="pwa-item" key={t}><span className={`chk${i === 0 ? ' on' : ''}`}>{i === 0 && <Check size={10} />}</span><p>{t}</p><em>{s}</em></div>
        ))}
        <div className="pwa-modal">
          <b>Install Field Service?</b>
          <small>Works offline. No app store needed.</small>
          <div><span>Not now</span><span className="go">Install</span></div>
        </div>
      </div>
    </div>
  )
}

/* ---------- customer web portal ---------- */
export function SiteMock({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`m site ${theme}`} role="img" aria-label="Illustrative customer web portal">
      <Chrome url="portal.example.com" />
      <div className="si-nav"><b /> <span>Orders</span><span>Invoices</span><span>Support</span><i>Sign in</i></div>
      <div className="si-hero">
        <div>
          <h5>Track every order, from quote to delivery.</h5>
          <p>One secure portal for your customers.</p>
          <span className="si-btn">Open portal</span>
        </div>
        <div className="si-viz">
          <svg viewBox="0 0 200 110" aria-hidden="true">
            <path d="M0 90C25 84 40 70 62 66S104 70 124 46 168 26 200 14V110H0Z" className="a" />
            <path d="M0 90C25 84 40 70 62 66S104 70 124 46 168 26 200 14" className="ln" />
          </svg>
        </div>
      </div>
      <div className="si-cards">
        {['Open orders', 'In transit', 'Delivered'].map((t, i) => (<div key={t}><small>{t}</small><b>{[24, 9, 312][i]}</b></div>))}
      </div>
    </div>
  )
}

/* ---------- process automation ---------- */
export function ProcessMock({ theme = 'light' }: { theme?: Theme }) {
  const steps = [['Request received', '0 s'], ['Rules checked', '1 s'], ['Approval routed', '4 s'], ['Posted to ERP', '2 s']]
  return (
    <div className={`m proc ${theme}`} role="img" aria-label="Illustrative automated business process">
      {steps.map(([t, d], i) => (
        <div key={t} className="pr-step">
          <span className="pr-n"><Check size={11} /></span>
          <p>{t}</p><em>{d}</em>
          {i < steps.length - 1 && <u />}
        </div>
      ))}
    </div>
  )
}

/* ---------- terminal ---------- */
const LOG = [
  ['cmd', '$ fyneer release --env production'],
  ['ok', 'Lint and type check'],
  ['ok', 'Automated tests'],
  ['ok', 'Security and dependency scan'],
  ['ok', 'Build and package'],
  ['ok', 'Deploy with rollback ready'],
  ['live', 'Monitoring healthy'],
]
export function TerminalMock({ run }: { run: boolean }) {
  return (
    <div className={`m term dark${run ? ' run' : ''}`} role="img" aria-label="Illustrative release pipeline log">
      <div className="m-bar"><i /><i /><i /><span>release.log</span></div>
      <div className="term-body" aria-hidden="true">
        {LOG.map(([k, t], i) => (
          <p key={t} className={k} style={{ ['--i' as string]: i }}>
            {k === 'ok' && <Check size={13} />}
            {k === 'live' && <u />}
            {t}
          </p>
        ))}
        <span className="caret" />
      </div>
    </div>
  )
}
