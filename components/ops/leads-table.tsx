'use client'

import { ExternalLink } from 'lucide-react'
import type { Lead } from '@/lib/types'
import { StatusBadge } from './status-badge'

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export function LeadTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="ops-table" aria-busy="true" aria-label="Loading leads">
      <div className="ops-table-head ops-table-grid">
        <span>Lead</span>
        <span>Service</span>
        <span>Budget</span>
        <span>Score</span>
        <span>Status</span>
        <span>Created</span>
        <span aria-hidden="true" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div className="ops-table-row ops-table-grid" key={i}>
          <div className="ops-cell-main">
            <span className="ops-skel ops-skel-avatar" />
            <span className="ops-cell-stack">
              <span className="ops-skel ops-skel-line" style={{ width: 130 }} />
              <span className="ops-skel ops-skel-line ops-skel-short" style={{ width: 170 }} />
            </span>
          </div>
          <span className="ops-skel ops-skel-line" style={{ width: 110 }} />
          <span className="ops-skel ops-skel-line" style={{ width: 80 }} />
          <span className="ops-skel ops-skel-line ops-skel-short" style={{ width: 44 }} />
          <span className="ops-skel ops-skel-badge" />
          <span className="ops-skel ops-skel-line ops-skel-short" style={{ width: 80 }} />
          <span aria-hidden="true" />
        </div>
      ))}
    </div>
  )
}

export function LeadsTable({
  leads,
  onSelect,
}: {
  leads: Lead[]
  onSelect: (lead: Lead) => void
}) {
  if (leads.length === 0) return null
  return (
    <div className="ops-table">
      <div className="ops-table-head ops-table-grid">
        <span>Lead</span>
        <span>Service</span>
        <span>Budget</span>
        <span>Score</span>
        <span>Status</span>
        <span>Created</span>
        <span className="sr-only">Actions</span>
      </div>
      {leads.map((lead) => (
        <div
          className="ops-table-row ops-table-grid"
          key={lead.id}
          onClick={() => onSelect(lead)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onSelect(lead)
            }
          }}
          role="button"
          aria-label={`Open details for ${lead.name}`}
        >
          <div className="ops-cell-main">
            <span className="ops-avatar">{initials(lead.name)}</span>
            <span className="ops-cell-stack">
              <strong>{lead.name}</strong>
              <small>{lead.email}</small>
            </span>
          </div>
          <span className="ops-cell-muted">{lead.service || '—'}</span>
          <span className="ops-cell-muted">{lead.budget || '—'}</span>
          <span className="ops-score">
            <strong>{lead.lead_score ?? 0}</strong>
            <small>/ 100</small>
          </span>
          <StatusBadge status={lead.lead_status} />
          <span className="ops-cell-muted">{formatDate(lead.created_at)}</span>
          <span className="ops-row-action" aria-hidden="true">
            <ExternalLink size={15} />
          </span>
        </div>
      ))}
    </div>
  )
}

export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}
