'use client'

import { useCallback, useDeferredValue, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { useLeads } from '@/components/ops/use-leads'
import { RefreshControl } from '@/components/ops/refresh-control'
import { LeadTableSkeleton, LeadsTable } from '@/components/ops/leads-table'
import { LeadsEmptyState, LeadsErrorState } from '@/components/ops/lead-states'
import { LeadDrawer } from '@/components/ops/lead-drawer'
import { ToastStack, type ToastData } from '@/components/ops/toast'
import { LEAD_STATUS_LABELS, LEAD_STATUSES, type Lead, type LeadStatus } from '@/lib/types'

export default function OpsLeadsPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [service, setService] = useState('all')

  const deferredQuery = useDeferredValue(query)

  const filterQuery = useMemo(
    () => ({ q: deferredQuery, status, service }),
    [deferredQuery, status, service],
  )

  const { leads, total, services, status: loadStatus, refreshing, live, refresh } = useLeads(
    filterQuery,
    { live: true },
  )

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

  const fanned = query !== '' || status !== 'all' || service !== 'all'

  return (
    <div className="ops-page">
      <div className="ops-page-head">
        <div>
          <h2>Leads</h2>
          <p className="ops-page-sub">{total} lead{total === 1 ? '' : 's'} in view.</p>
        </div>
        <RefreshControl refreshing={refreshing} live={live} onRefresh={refresh} />
      </div>

      <div className="ops-toolbar">
        <label className="ops-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search leads</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, phone or service…"
            aria-label="Search leads"
          />
        </label>
        <label className="ops-select-wrap">
          <span className="sr-only">Filter by status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <option value="all">All statuses</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {LEAD_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="ops-select-wrap">
          <span className="sr-only">Filter by service</span>
          <select value={service} onChange={(e) => setService(e.target.value)} aria-label="Filter by service">
            <option value="all">All services</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <section className="ops-section">
        {loadStatus === 'loading' ? (
          <LeadTableSkeleton rows={7} />
        ) : loadStatus === 'error' ? (
          <LeadsErrorState onRetry={refresh} />
        ) : leads.length === 0 ? (
          <LeadsEmptyState fanned={fanned} />
        ) : (
          <LeadsTable leads={leads} onSelect={setSelected} />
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
