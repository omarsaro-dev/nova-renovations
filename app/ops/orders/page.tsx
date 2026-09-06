import { Package } from 'lucide-react'

export const metadata = {
  title: 'Orders · FlowGrid Operations',
}

export default function OpsOrdersPage() {
  return (
    <div className="ops-page">
      <div className="ops-page-head">
        <div>
          <h2>Orders</h2>
          <p className="ops-page-sub">Purchases and fulfilled projects.</p>
        </div>
      </div>

      <section className="ops-section">
        <div className="ops-state-block">
          <span className="ops-state-icon"><Package size={22} /></span>
          <h3>Orders coming next.</h3>
          <p>
            No <code>public.orders</code> table is configured in this Supabase project yet.
            Once orders are added, this section will display real order data.
          </p>
        </div>
      </section>
    </div>
  )
}
