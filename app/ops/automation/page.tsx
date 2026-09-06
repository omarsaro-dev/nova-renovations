'use client'

import { useEffect, useState } from 'react'
import { Activity, CheckCircle2, GitBranch, Send, Server, XCircle } from 'lucide-react'

type IntegrationState = 'connected' | 'not-configured' | 'error'
type Integration = { state: IntegrationState; label: string; detail: string }
type OpsConfig = {
  supabase: Integration
  n8n: Integration
  telegram: Integration
}

const ICONS: Record<string, React.ReactNode> = {
  supabase: <Server size={17} />,
  n8n: <GitBranch size={17} />,
  telegram: <Send size={17} />,
}

function StateBadge({ state }: { state: IntegrationState }) {
  return (
    <span className={`ops-integration-state is-${state}`}>
      {state === 'connected' ? <CheckCircle2 size={13} aria-hidden="true" /> : state === 'error' ? <XCircle size={13} aria-hidden="true" /> : <span className="ops-badge-dot" aria-hidden="true" />}
      {state === 'connected' ? 'CONNECTED' : state === 'error' ? 'ERROR' : 'NOT CONFIGURED'}
    </span>
  )
}

export default function OpsAutomationPage() {
  const [config, setConfig] = useState<OpsConfig | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetch('/api/config')
      .then((r) => r.json())
      .then((json) => {
        if (active) {
          setConfig(json)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const rows: { key: string; label: string }[] = [
    { key: 'supabase', label: 'Supabase' },
    { key: 'n8n', label: 'n8n' },
    { key: 'telegram', label: 'Telegram' },
  ]

  return (
    <div className="ops-page">
      <div className="ops-page-head">
        <div>
          <h2>Automation</h2>
          <p className="ops-page-sub">Status of the NOVA Renovations lead pipeline integrations.</p>
        </div>
      </div>

      <section className="ops-section">
        <div className="ops-section-head">
          <div>
            <span className="ops-eyebrow">INTEGRATION STATUS</span>
            <h3>Connected systems</h3>
          </div>
        </div>
        {loading ? (
          <div className="ops-integration-list" aria-busy="true">
            {rows.map((r) => (
              <div className="ops-integration-row" key={r.key}>
                <div className="ops-integration-label">
                  <span className="ops-skel ops-skel-icon" />
                  <span className="ops-skel ops-skel-line" style={{ width: 110 }} />
                </div>
                <span className="ops-skel ops-skel-badge" style={{ width: 120 }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="ops-integration-list">
            {rows.map((row) => {
              const item = config?.[row.key as keyof OpsConfig]
              return (
                <div className="ops-integration-row" key={row.key}>
                  <div className="ops-integration-label">
                    <span className="ops-integration-icon">{ICONS[row.key]}</span>
                    <span>
                      <b>{row.label}</b>
                      <small>{item?.detail ?? 'Unknown'}</small>
                    </span>
                  </div>
                  <StateBadge state={item?.state ?? 'error'} />
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="ops-section">
        <div className="ops-section-head">
          <div>
            <span className="ops-eyebrow">ACTIVITY</span>
            <h3>Recent automation events</h3>
          </div>
        </div>
        <div className="ops-activity-empty">
          <span className="ops-state-icon"><Activity size={22} /></span>
          <p>No automation events recorded yet.</p>
        </div>
      </section>
    </div>
  )
}
