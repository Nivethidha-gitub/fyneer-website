/* Illustrative app screens drawn in CSS with sample data. Replace with real screenshots when supplied (see README). */
type Theme = 'light' | 'dark'

const Status = () => <div className="ph-status"><span>9:41</span><span>5G</span></div>
const Tabs = () => <div className="ph-tabs"><i className="on" /><i /><i /><i /></div>

export function CustomerOrder({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`phone ${theme}`} role="img" aria-label="Illustrative Water'O'Water customer screen for ordering water cans">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>Customer</small><b>Order water</b></div>
      <div className="ph-card">
        <p><b>Water cans</b><small>Delivered to your door</small></p>
        <div className="stepper"><i>&minus;</i><b>2</b><i>+</i></div>
      </div>
      <div className="ph-row"><span className="dot d1" /><p><b>Delivery address</b><small>Confirm where to deliver</small></p><em>Change</em></div>
      <div className="ph-row"><span className="dot d0" /><p><b>Preferred time</b><small>Today, afternoon</small></p><em>Change</em></div>
      <div className="ph-btn">Place order</div>
      <Tabs />
    </div>
  )
}

export function CustomerTrack({ theme = 'light' }: { theme?: Theme }) {
  const steps: [string, boolean][] = [['Order placed', true], ['Assigned to a rider', true], ['Delivered', false]]
  return (
    <div className={`phone ${theme}`} role="img" aria-label="Illustrative screen showing the status of a water order">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>Order #1042</small><b>Your delivery</b></div>
      <div className="ph-hero"><small>2 water cans</small><b>On the way</b><i><u style={{ width: '66%' }} /></i></div>
      <ol className="ph-steps">{steps.map(([t, on]) => <li key={t} className={on ? 'on' : ''}>{t}</li>)}</ol>
      <Tabs />
    </div>
  )
}

export function SupplierOrders({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`phone ${theme}`} role="img" aria-label="Illustrative supplier screen listing incoming orders">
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

export function RiderDeliveries({ theme = 'light' }: { theme?: Theme }) {
  return (
    <div className={`phone ${theme}`} role="img" aria-label="Illustrative delivery rider screen with assigned deliveries">
      <div className="ph-notch" /><Status />
      <div className="ph-head"><small>Delivery rider</small><b>My deliveries</b></div>
      <div className="ph-card"><p><b>Next stop</b><small>Order #1041 &middot; 1 can</small></p><em className="pill">On the way</em></div>
      {[['Order #1043', 'Queued'], ['Order #1044', 'Queued']].map(([a, s]) => (
        <div className="ph-row" key={a}><span className="dot d2" /><p><b>{a}</b><small>Assigned to you</small></p><em>{s}</em></div>
      ))}
      <div className="ph-btn">Mark as delivered</div>
      <Tabs />
    </div>
  )
}

export const MOCKS = { customer: CustomerOrder, supplier: SupplierOrders, rider: RiderDeliveries } as const
