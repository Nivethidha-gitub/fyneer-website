import type { Theme } from './Mockups'

/* Illustrative product screens with sample data. They show the roles and flows
   described for each product, not final interface designs. */

const Tabs = () => <div className="ph-tabs"><i className="on" /><i /><i /><i /></div>
const Status = () => <div className="ph-status"><span>9:41</span><span>5G</span></div>

export function WowCustomer({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m phone ${theme}`} role="img" aria-label="Illustrative customer ordering screen">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>Customer</small><b>Order water</b></div>
      <div className="ph-card">
        <p><b>Water can</b><small>Delivered to your door</small></p>
        <div className="stepper"><i>−</i><b>2</b><i>+</i></div>
      </div>
      <div className="ph-row"><span className="dot d1" /><p><b>Delivery address</b><small>Saved address</small></p><em>Change</em></div>
      <div className="ph-row"><span className="dot d0" /><p><b>Preferred time</b><small>Today, afternoon</small></p><em>Change</em></div>
      <div className="ph-btn">Place order</div>
      <Tabs />
    </div>
  )
}

export function WowSupplier({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m phone ${theme}`} role="img" aria-label="Illustrative supplier order management screen">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>Supplier</small><b>Incoming orders</b></div>
      <div className="ph-hero"><small>New today</small><b>12 <u>orders</u></b><i><u style={{ width: '40%' }} /></i></div>
      {[['Order #1042', '2 cans', 'New'], ['Order #1041', '1 can', 'Assigned'], ['Order #1040', '3 cans', 'Delivered']].map(([a, t, s], i) => (
        <div className="ph-row" key={a}><span className={`dot d${i === 0 ? 1 : i === 1 ? 2 : 0}`} /><p><b>{a}</b><small>{t}</small></p><em>{s}</em></div>
      ))}
      <Tabs />
    </div>
  )
}

export function WowRider({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m phone ${theme}`} role="img" aria-label="Illustrative delivery rider screen">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>Delivery rider</small><b>My deliveries</b></div>
      <div className="ph-card">
        <p><b>Next stop</b><small>Order #1041 · 1 can</small></p>
        <em className="pill warn">On the way</em>
      </div>
      {[['Order #1043', 'Queued'], ['Order #1044', 'Queued']].map(([a, s]) => (
        <div className="ph-row" key={a}><span className="dot d2" /><p><b>{a}</b><small>Assigned to you</small></p><em>{s}</em></div>
      ))}
      <div className="ph-btn">Mark as delivered</div>
      <Tabs />
    </div>
  )
}

const FF = { indigo: '#3432CC', navy: '#17183F', orange: '#FF5B27' }

const CATS: [string, number, string][] = [
  ['Jumu\u2019ah collection', 78, FF.indigo],
  ['Rent', 62, FF.indigo],
  ['Ramadan / Iftar', 44, FF.indigo],
  ['Electricity', 38, FF.orange],
]

const BARS = [34, 48, 41, 60, 52, 66]

export function FlowDash({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m dash ff ${theme}`} role="img" aria-label="Illustrative mosque finance dashboard with income, expenses, net balance and rents overdue">
      <div className="m-chrome" aria-hidden="true"><i /><i /><i /><span className="m-url">app.example.org</span></div>
      <div className="dash-body">
        <div className="dash-top">
          <b>Dashboard</b>
          <span className="pill ok">Sample data</span>
        </div>
        <div className="ff-stats">
          {[['Income', '\u20B91,24,500', ''], ['Expenses', '\u20B982,300', ''], ['Net balance', '\u20B942,200', 'Surplus'], ['Rents overdue', '2', 'Follow up']].map(([l, v, n]) => (
            <div key={l}><small>{l}</small><b>{v}</b>{n ? <em>{n}</em> : null}</div>
          ))}
        </div>
        <div className="ff-two">
          <div className="ff-card">
            <small>Income by category</small>
            {CATS.map(([n, w, c]) => (
              <p key={n}><span>{n}</span><i><u style={{ width: `${w}%`, background: c }} /></i></p>
            ))}
          </div>
          <div className="ff-card">
            <small>Last six months</small>
            <div className="ff-bars">{BARS.map((h, i) => <u key={i} style={{ height: `${h}%` }} />)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FlowPhone({ theme = 'dark' }: { theme?: Theme }) {
  return (
    <div className={`m phone ff ${theme}`} role="img" aria-label="Illustrative mosque finance app on a phone">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>This month</small><b>Net balance</b></div>
      <div className="ph-hero"><small>Surplus</small><b>{'\u20B9'}42,200</b><i><u style={{ width: '68%' }} /></i></div>
      {[['Jumu\u2019ah collection', 'Income', '\u20B912,400'], ['Electricity bill', 'Expense', '\u20B93,850'], ['Shop rent', 'Rent due', '\u20B96,000']].map(([a, t, s], i) => (
        <div className="ph-row" key={a}><span className={`dot d${i === 1 ? 1 : 0}`} /><p><b>{a}</b><small>{t}</small></p><em>{s}</em></div>
      ))}
      <Tabs />
    </div>
  )
}

const Chrome = () => <div className="m-chrome" aria-hidden="true"><i /><i /><i /><span className="m-url">app.example.org</span></div>

export function FlowBudget({ theme = 'light' }: { theme?: Theme }) {
  const rows: [string, string, number, boolean][] = [['Electricity', '₹4,200 of ₹5,000', 84, false], ['Water', '₹1,100 of ₹2,000', 55, false], ['Staff payments', '₹22,500 of ₹20,000', 100, true], ['Repairs', '₹900 of ₹4,000', 23, false]]
  return (
    <div className={`m dash ff ${theme}`} role="img" aria-label="Illustrative budget against actual spending by category">
      <Chrome />
      <div className="dash-body">
        <div className="dash-top"><b>Budget vs actual</b><span className="pill ok">Sample data</span></div>
        <div className="ff-card">
          {rows.map(([n, t, w, over]) => (
            <p key={n}><span>{n} <em className="ff-sub">{t}</em></span><i><u style={{ width: `${w}%`, background: over ? '#FF5B27' : '#3432CC' }} /></i></p>
          ))}
        </div>
        <div className="ff-warn"><b>Over monthly budget</b><span>Staff payments will be over by {'₹'}2,500. Record anyway?</span></div>
      </div>
    </div>
  )
}

export function FlowRecord({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`m dash ff ${theme}`} role="img" aria-label="Illustrative form for recording an income entry">
      <Chrome />
      <div className="dash-body">
        <div className="dash-top"><b>Record income</b><span className="pill ok">Sample data</span></div>
        <div className="ff-form">
          <label><small>Category</small><span>Jumu&rsquo;ah collection</span></label>
          <label><small>Amount ({'₹'})</small><span>12,400</span></label>
          <label><small>Date</small><span>Friday, 27 Nov</span></label>
          <label><small>Note</small><span>Collection box 2</span></label>
        </div>
        <div className="ff-btns"><u>Save entry</u><i>Cancel</i></div>
        <p className="ff-fine">Mistakes are fixed by correction with a reason, so the history stays clear.</p>
      </div>
    </div>
  )
}

export function FlowSantha({ theme = 'light' }: { theme?: Theme }) {
  const rows: [string, string, boolean][] = [['A. Rahman', '₹500', true], ['M. Farook', '₹500', true], ['S. Ibrahim', '₹300', false], ['K. Basheer', '₹300', false]]
  return (
    <div className={`m dash ff ${theme}`} role="img" aria-label="Illustrative santha payer list with paid and unpaid members">
      <Chrome />
      <div className="dash-body">
        <div className="dash-top"><b>Santha</b><span className="pill warn">2 unpaid this month</span></div>
        <div className="ff-list">
          {rows.map(([n, a, paid]) => (<p key={n}><b>{n}</b><span>{a}</span><em className={paid ? 'ok' : 'due'}>{paid ? 'Paid' : 'Unpaid'}</em></p>))}
        </div>
        <div className="ff-list">
          <p><b>Shop 1, main road</b><span>{'₹'}6,000</span><em className="ok">Received</em></p>
          <p><b>Shop 2, main road</b><span>{'₹'}6,000</span><em className="due">Overdue</em></p>
        </div>
      </div>
    </div>
  )
}

export function FlowReports({ theme = 'light' }: { theme?: Theme }) {
  const rows = [['Income Report', 'Monthly income totals and entries by category.'], ['Expense Report', 'Monthly expense totals and entries by category.'], ['Annual Income Report', 'Full-year income by month and category.'], ['Annual Expense Report', 'Full-year expenses by month and category.'], ['Monthly Statement', 'Download the full PDF statement for trustees.']]
  return (
    <div className={`m dash ff ${theme}`} role="img" aria-label="Illustrative list of available reports">
      <Chrome />
      <div className="dash-body">
        <div className="dash-top"><b>All reports</b><span className="pill ok">Sample data</span></div>
        <div className="ff-list rep">{rows.map(([t, d]) => (<p key={t}><b>{t}</b><span>{d}</span></p>))}</div>
      </div>
    </div>
  )
}
