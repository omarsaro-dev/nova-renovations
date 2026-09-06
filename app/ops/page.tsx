'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, UserPlus, Flame, SunMedium, Snowflake, Users } from 'lucide-react'
import { useLeads } from '@/components/ops/use-leads'
import { KpiCard, KpiCardSkeleton } from '@/components/ops/kpi-card'
import { RefreshControl } from '@/components/ops/refresh-control'
import { LeadTableSkeleton, LeadsTable } from '@/components/ops/leads-table'
import { LeadsEmptyState, LeadsErrorState } from '@/components/ops/lead-states'
import { LeadDrawer } from '@/components/ops/lead-drawer'
import { ToastStack, type ToastData } from '@/components/ops/toast'
import type { Lead, LeadStatus } from '@/lib/types'

const kpis = [
  { key: 'total', label: 'Total Leads', icon: <Users size={17} /> },
  { key: 'new', label: 'New Leads', icon: <UserPlus size={17} /> },
  { key: 'hot', label: 'Hot Leads', icon: <Flame size={17} /> },
  { key: 'warm', label: 'Warm Leads', icon: <SunMedium size={17} /> },
  { key: 'cold', label: 'Cold Leads', icon: <Snowflake size={17} /> },
]

export default function OpsOverviewPage() {
  const emptyQuery = useMemo(() => ({ q: '', status: 'all', service: 'all' }), [])
  const { leads, counts, status, refreshing, live, refresh } = useLeads(emptyQuery, { live: true })

  const [selected, setSelected] = useState<Lead | null>(null)
  const [updating, setUpdating] = useState(false)
  const [toasts, setToasts] = useState<ToastData[]>([])
  const toastId = useRef(0)

  const pushToast = useCallback((text: string, tone: 'success' | 'error') => {
    const id = ++toastId.current
    setToasts((prev) => [...prev, { id, text, tone }])
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const changeStatus = useCallback(
    async (id: string, newStatus: LeadStatus) => {
      try {
        const res = await fetch(`/api/leads/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus }),
        })
        const json = await res.json()
        if (!res.ok) return { ok: false, error: json?.message }
        refresh()
        return { ok: true }
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : 'Network error' }
      }
    },
    [refresh],
  )

  const total = (counts.new ?? 0) + (counts.hot ?? 0) + (counts.warm ?? 0) + (counts.cold ?? 0)

  return (
    <div className="ops-page">
      <div className="ops-page-head">
        <div>
          <h2>Lead pipeline</h2>
          <p className="ops-page-sub">Real-time overview of leads from the NOVA Renovations website.</p>
        </div>
        <RefreshControl refreshing={refreshing} live={live} onRefresh={refresh} />
      </div>

      <section className="ops-kpi-grid" aria-label="Key performance indicators">
        {status === 'loading' ? (
          Array.from({ length: 5 }).map((_, i) => <KpiCardSkeleton key={i} />)
        ) : (
          kpis.map((kpi, i) => (
            <KpiCard
              key={kpi.key}
              label={kpi.label}
              value={kpi.key === 'total' ? total : counts[kpi.key] ?? 0}
              accent={kpi.key === 'new'}
            />
          ))
        )}
      </section>

      <section className="ops-section">
        <div className="ops-section-head">
          <div>
            <span className="ops-eyebrow">RECENT LEADS</span>
            <h3>Latest inquiries</h3>
          </div>
          <Link className="ops-text-link" href="/ops/leads">
            View all leads <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {status === 'loading' ? (
          <LeadTableSkeleton rows={5} />
        ) : status === 'error' ? (
          <LeadsErrorState onRetry={refresh} />
        ) : leads.length === 0 ? (
          <LeadsEmptyState />
        ) : (
          <LeadsTable leads={leads.slice(0, 8)} onSelect={setSelected} />
        )}
      </section>

      {selected && (
        <LeadDrawer
          lead={selected}
          onClose={() => setSelected(null)}
          onStatusChange={changeStatus}
          isUpdating={updating}
          onUpdating={setUpdating}
          onToast={pushToast}
        />
      )}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
