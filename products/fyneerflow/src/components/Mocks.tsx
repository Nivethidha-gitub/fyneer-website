/* Illustrative FyneerFlow screens drawn in CSS with sample data. Replace with real screenshots when supplied (see README). */
type Theme = 'light' | 'dark'
const R = '₹'

const Chrome = () => <div className="m-chrome" aria-hidden="true"><i /><i /><i /><span className="m-url">app.example.org</span></div>
const Top = ({ t, pill = 'Sample data', warn = false }: { t: string; pill?: string; warn?: boolean }) => <div className="dash-top"><b>{t}</b><span className={`pill ${warn ? 'warn' : 'ok'}`}>{pill}</span></div>

export function Dash({ theme = 'light' }: { theme?: Theme }) {
  const cats: [string, number, boolean][] = [['Jumu’ah collection', 78, false], ['Rent', 62, false], ['Ramadan / Iftar', 44, false], ['Electricity', 38, true]]
  const bars = [34, 48, 41, 60, 52, 66]
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative FyneerFlow dashboard with income, expenses, net balance and rents overdue">
      <Chrome />
      <div className="dash-body">
        <Top t="Dashboard" />
        <div className="ff-stats">
          {[['Income', `${R}1,24,500`, ''], ['Expenses', `${R}82,300`, ''], ['Net balance', `${R}42,200`, 'Surplus'], ['Rents overdue', '2', 'Follow up']].map(([l, v, n]) => (
            <div key={l}><small>{l}</small><b>{v}</b>{n ? <em>{n}</em> : null}</div>
          ))}
        </div>
        <div className="ff-two">
          <div className="ff-card"><small>Income by category</small>{cats.map(([n, w, o]) => <p key={n}><span>{n}</span><i><u style={{ width: `${w}%`, background: o ? '#FF5B27' : undefined }} /></i></p>)}</div>
          <div className="ff-card"><small>Last six months</small><div className="ff-bars">{bars.map((h, i) => <u key={i} style={{ height: `${h}%` }} />)}</div></div>
        </div>
      </div>
    </div>
  )
}

export function Record({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative form for recording an income entry">
      <Chrome />
      <div className="dash-body">
        <Top t="Record income" />
        <div className="ff-form">
          <label><small>Category</small><span>Jumu&rsquo;ah collection</span></label>
          <label><small>Amount ({R})</small><span>12,400</span></label>
          <label><small>Date</small><span>Friday, 27 Nov</span></label>
          <label><small>Note</small><span>Collection box 2</span></label>
        </div>
        <div className="ff-btns"><u>Save entry</u><i>Cancel</i></div>
        <p className="ff-fine">Mistakes are fixed by a correction with a reason, so the history stays clear.</p>
      </div>
    </div>
  )
}

export function Budget({ theme = 'light' }: { theme?: Theme }) {
  const rows: [string, string, number, boolean][] = [['Electricity', `${R}4,200 of ${R}5,000`, 84, false], ['Water', `${R}1,100 of ${R}2,000`, 55, false], ['Staff payments', `${R}22,500 of ${R}20,000`, 100, true], ['Repairs', `${R}900 of ${R}4,000`, 23, false]]
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative budget against actual spending by category">
      <Chrome />
      <div className="dash-body">
        <Top t="Budget vs actual" />
        <div className="ff-card">{rows.map(([n, t, w, o]) => <p key={n}><span>{n} <em className="ff-sub">{t}</em></span><i><u style={{ width: `${w}%`, background: o ? '#FF5B27' : undefined }} /></i></p>)}</div>
        <div className="ff-warn"><b>Over monthly budget</b><span>Staff payments will be over by {R}2,500. Record anyway?</span></div>
      </div>
    </div>
  )
}

export function Santha({ theme = 'light' }: { theme?: Theme }) {
  const rows: [string, string, boolean][] = [['A. Rahman', `${R}500`, true], ['M. Farook', `${R}500`, true], ['S. Ibrahim', `${R}300`, false], ['K. Basheer', `${R}300`, false]]
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative santha payer list with paid and unpaid members">
      <Chrome />
      <div className="dash-body">
        <Top t="Santha" pill="2 unpaid this month" warn />
        <div className="ff-list">{rows.map(([n, a, p]) => <p key={n}><b>{n}</b><span>{a}</span><em className={p ? 'ok' : 'due'}>{p ? 'Paid' : 'Unpaid'}</em></p>)}</div>
        <div className="ff-list">
          <p><b>Shop 1, main road</b><span>{R}6,000</span><em className="ok">Received</em></p>
          <p><b>Shop 2, main road</b><span>{R}6,000</span><em className="due">Overdue</em></p>
        </div>
      </div>
    </div>
  )
}

export function Reports({ theme = 'light' }: { theme?: Theme }) {
  const rows = [['Income Report', 'Monthly income totals and entries by category.'], ['Expense Report', 'Monthly expense totals and entries by category.'], ['Annual Income Report', 'Full-year income by month and category.'], ['Annual Expense Report', 'Full-year expenses by month and category.'], ['Monthly Statement', 'Download the full PDF statement for trustees.']]
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative list of available reports">
      <Chrome />
      <div className="dash-body"><Top t="All reports" /><div className="ff-list rep">{rows.map(([t, d]) => <p key={t}><b>{t}</b><span>{d}</span></p>)}</div></div>
    </div>
  )
}

export function Tenants({ theme = 'light' }: { theme?: Theme }) {
  const rows: [string, string, string, boolean][] = [['Shop 1', 'Tenant A', `${R}8,000`, false], ['Shop 2', 'Tenant B', `${R}6,500`, false], ['Shop 3', 'Tenant C', `${R}7,200`, true]]
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative list of shops, tenants and monthly rent">
      <Chrome />
      <div className="dash-body">
        <Top t="Shops and tenants" pill="1 rent due" warn />
        <div className="ff-list">{rows.map(([sh, t, r, d]) => <p key={sh}><b>{sh}<br /><span className="ff-sub">{t} &middot; monthly rent {r}</span></b><em className={d ? 'due' : 'ok'}>{d ? 'Due' : 'Paid'}</em></p>)}</div>
        <div className="ff-btns"><u>Add shop</u><i>Add tenant</i></div>
      </div>
    </div>
  )
}

export function Admin({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative list of deletion requests awaiting review">
      <Chrome />
      <div className="dash-body">
        <Top t="Deleted entries" pill="2 requests" warn />
        <div className="ff-list">
          <p><b>Electricity bill<br /><span className="ff-sub">Reason: entered twice</span></b><em className="due">Pending</em></p>
          <p><b>Sadaqah box<br /><span className="ff-sub">Reason: wrong date</span></b><em className="due">Pending</em></p>
        </div>
        <div className="ff-btns"><u>Approve</u><i>Reject</i></div>
      </div>
    </div>
  )
}

export function Area({ theme = 'light' }: { theme?: Theme }) {
  const rows: [string, string][] = [['Chennai district', `${R}8,40,000`], ['Kanchipuram district', `${R}5,12,000`], ['Tiruvallur district', `${R}3,95,500`]]
  return (
    <div className={`m dash ${theme}`} role="img" aria-label="Illustrative area view that adds up mosques by district">
      <Chrome />
      <div className="dash-body">
        <Top t="Area dashboard" />
        <div className="ff-scope"><span>State</span><span className="on">District</span><span>Mosque</span></div>
        <div className="ff-list">{rows.map(([n, a]) => <p key={n}><b>{n}</b><span>{a}</span></p>)}</div>
      </div>
    </div>
  )
}

export function Phone({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`phone ${theme}`} role="img" aria-label="Illustrative FyneerFlow mobile screen showing net balance and recent entries">
      <div className="ph-notch" /><div className="ph-status"><span>9:41</span><span>5G</span></div>
      <div className="ph-head"><small>This month</small><b>Net balance</b></div>
      <div className="ph-hero"><small>Surplus</small><b>{R}42,200</b><i><u style={{ width: '68%' }} /></i></div>
      {[['Jumu’ah collection', 'Income', `${R}12,400`], ['Electricity bill', 'Expense', `${R}3,850`], ['Shop rent', 'Rent due', `${R}6,000`]].map(([a, t, s], i) => (
        <div className="ph-row" key={a}><span className={`dot d${i === 1 ? 2 : 0}`} /><p><b>{a}</b><small>{t}</small></p><em>{s}</em></div>
      ))}
      <div className="ph-tabs"><i className="on" /><i /><i /><i /></div>
    </div>
  )
}

export const MOCKS = { record: Record, tenants: Tenants, admin: Admin, dash: Dash, area: Area } as const
