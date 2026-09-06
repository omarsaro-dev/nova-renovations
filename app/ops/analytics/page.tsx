'use client'

import { useMemo } from 'react'
import { useLeads } from '@/components/ops/use-leads'
import { KpiCard, KpiCardSkeleton } from '@/components/ops/kpi-card'
import { RefreshControl } from '@/components/ops/refresh-control'
import { LeadsErrorState } from '@/components/ops/lead-states'
import { LEAD_STATUS_LABELS, LEAD_STATUSES } from '@/lib/types'

const STATUS_COLOR: Record<string, string> = {
  new: 'var(--fg-cyan)',
  hot: 'var(--fg-hot)',
  warm: 'var(--fg-warm)',
  cold: 'var(--fg-cold)',
}

export default function OpsAnalyticsPage() {
  const emptyQuery = useMemo(() => ({ q: '', status: 'all', service: 'all' }), [])
  const { leads, status, refreshing, live, refresh } = useLeads(emptyQuery)

  const byService = useMemo(() => {
    const map = new Map<string, number>()
    for (const l of leads) {
      const key = l.service?.trim() || 'Unknown'
      map.set(key, (map.get(key) ?? 0) + 1)
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1])
  }, [leads])

  const avgScore = useMemo(() => {
    if (leads.length === 0) return 0
    const sum = leads.reduce((acc, l) => acc + (l.lead_score ?? 0), 0)
    return Math.round(sum / leads.length)
  }, [leads])

  const statusCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const s of LEAD_STATUSES) map.set(s, 0)
    for (const l of leads) map.set(l.lead_status, (map.get(l.lead_status) ?? 0) + 1)
    return map
  }, [leads])

  const maxStatus = Math.max(1, ...Array.from(statusCounts.values()))
  const maxService = Math.max(1, ...byService.map(([, c]) => c))

  if (status === 'error') {
    return (
      <div className="ops-page">
        <LeadsErrorState onRetry={refresh} />
      </div>
    )
  }

  return (
    <div className="ops-page">
      <div className="ops-page-head">
        <div>
          <h2>Analytics</h2>
          <p className="ops-page-sub">Distribution of leads in the pipeline.</p>
        </div>
        <RefreshControl refreshing={refreshing} live={live} onRefresh={refresh} />
      </div>

      <section className="ops-kpi-grid" aria-label="Analytics summary">
        {status === 'loading' ? (
          <>
            <KpiCardSkeleton />
            <KpiCardSkeleton />
            <KpiCardSkeleton />
          </>
        ) : (
          <>
            <KpiCard label="Leads analyzed" value={leads.length} />
            <KpiCard label="Average lead score" value={`${avgScore} / 100`} accent />
            <KpiCard label="Services" value={byService.length} />
          </>
        )}
      </section>

      <section className="ops-section">
        <div className="ops-section-head">
          <div>
            <span className="ops-eyebrow">PIPELINE</span>
            <h3>Leads by status</h3>
          </div>
        </div>
        {status === 'loading' ? (
          <div className="ops-bars">
            {LEAD_STATUSES.map((s) => (
              <div className="ops-bar-row" key={s}>
                <span className="ops-skel ops-skel-line" style={{ width: 60 }} />
                <div className="ops-bar-track">
                  <span className="ops-skel" style={{ height: 10, width: '20%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="ops-bars">
            {LEAD_STATUSES.map((s) => {
              const count = statusCounts.get(s) ?? 0
              return (
                <div className="ops-bar-row" key={s}>
                  <span className="ops-bar-label">
                    {LEAD_STATUS_LABELS[s]} <b>{count}</b>
                  </span>
                  <div className="ops-bar-track">
                    <span
                      className="ops-bar-fill"
                      style={{ width: `${(count / maxStatus) * 100}%`, background: STATUS_COLOR[s] }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="ops-section">
        <div className="ops-section-head">
          <div>
            <span className="ops-eyebrow">SERVICES</span>
            <h3>Leads by service</h3>
          </div>
        </div>
        {status === 'loading' ? (
          <div className="ops-bars">
            {Array.from({ length: 3 }).map((_, i) => (
              <div className="ops-bar-row" key={i}>
                <span className="ops-skel ops-skel-line" style={{ width: 80 }} />
                <div className="ops-bar-track">
                  <span className="ops-skel" style={{ height: 10, width: '30%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : byService.length === 0 ? (
          <p className="ops-muted-block">No leads yet.</p>
        ) : (
          <div className="ops-bars">
            {byService.map(([service, count]) => (
              <div className="ops-bar-row" key={service}>
                <span className="ops-bar-label">
                  {service} <b>{count}</b>
                </span>
                <div className="ops-bar-track">
                  <span
                    className="ops-bar-fill"
                    style={{ width: `${(count / maxService) * 100}%`, background: 'var(--fg-cyan)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
