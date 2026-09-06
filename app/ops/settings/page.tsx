import { Settings as SettingsIcon } from 'lucide-react'

function VarRow({ name, configured, publicKey = false }: { name: string; configured: boolean; publicKey?: boolean }) {
  return (
    <div className="ops-integration-row">
      <div className="ops-integration-label">
        <span className="ops-integration-icon"><SettingsIcon size={17} /></span>
        <span>
          <b>{name}</b>
          <small>{publicKey ? 'Used by the browser (client-safe)' : 'Server-side only — never exposed to the browser'}</small>
        </span>
      </div>
      <span className={`ops-integration-state ${configured ? 'is-connected' : 'is-not-configured'}`}>
        {configured ? 'SET' : 'NOT SET'}
      </span>
    </div>
  )
}

export default function OpsSettingsPage() {
  const vars = [
    { name: 'NEXT_PUBLIC_SUPABASE_URL', configured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL), publicKey: true },
    { name: 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', configured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY), publicKey: true },
    { name: 'SUPABASE_SERVICE_ROLE_KEY', configured: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY) },
    { name: 'N8N_LEAD_STATUS_WEBHOOK_URL', configured: Boolean(process.env.N8N_LEAD_STATUS_WEBHOOK_URL) },
  ]

  return (
    <div className="ops-page">
      <div className="ops-page-head">
        <div>
          <h2>Settings</h2>
          <p className="ops-page-sub">Environment and integration configuration.</p>
        </div>
      </div>

      <section className="ops-section">
        <div className="ops-section-head">
          <div>
            <span className="ops-eyebrow">ENVIRONMENT</span>
            <h3>Configuration variables</h3>
          </div>
        </div>
        <div className="ops-integration-list">
          {vars.map((v) => (
            <VarRow key={v.name} name={v.name} configured={v.configured} publicKey={v.publicKey} />
          ))}
        </div>
        <p className="ops-muted-block ops-settings-note">
          Secrets are reported as SET/NOT SET only. Values are never displayed or sent to the browser.
        </p>
      </section>
    </div>
  )
}
