'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { LEAD_STATUS_LABELS, LEAD_STATUSES, type Lead, type LeadStatus } from '@/lib/types'
import { StatusBadge } from './status-badge'

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="ops-field">
      <span className="ops-field-label">{label}</span>
      <span className="ops-field-value">{value || '—'}</span>
    </div>
  )
}

export type StatusChangeResult = { ok: boolean; error?: string }

export function LeadDrawer({
  lead,
  onClose,
  onStatusChange,
  isUpdating,
  onUpdating,
  onToast,
}: {
  lead: Lead
  onClose: () => void
  onStatusChange: (id: string, status: LeadStatus) => Promise<StatusChangeResult>
  isUpdating: boolean
  onUpdating: (b: boolean) => void
  onToast: (text: string, tone: 'success' | 'error') => void
}) {
  const [active, setActive] = useState<LeadStatus>(lead.lead_status)

  async function updateStatus(newStatus: LeadStatus) {
    if (newStatus === active || isUpdating) return
    setActive(newStatus)
    onUpdating(true)
    const result = await onStatusChange(lead.id, newStatus)
    onUpdating(false)
    if (result.ok) {
      onToast(`${lead.name} moved to ${LEAD_STATUS_LABELS[newStatus]}.`, 'success')
    } else {
      setActive(lead.lead_status)
      onToast(`Status update failed${result.error ? `: ${result.error}` : '.'}`, 'error')
    }
  }

  return (
    <div className="ops-drawer-backdrop" onClick={onClose}>
      <aside
        className="ops-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Lead details for ${lead.name}`}
      >
        <div className="ops-drawer-head">
          <div>
            <span className="ops-eyebrow">LEAD DETAILS</span>
            <h2>{lead.name}</h2>
          </div>
          <button className="ops-icon" onClick={onClose} aria-label="Close lead details">
            <X size={19} />
          </button>
        </div>

        <div className="ops-drawer-status-row">
          <StatusBadge status={active} />
          <span className="ops-score">
            <strong>{lead.lead_score ?? 0}</strong>
            <small>/ 100</small>
          </span>
        </div>

        <div className="ops-field-grid">
          <Field label="Email" value={lead.email} />
          <Field label="Phone" value={lead.phone ?? ''} />
          <Field label="Service" value={lead.service ?? ''} />
          <Field label="Project Type" value={lead.project_type ?? ''} />
          <Field label="Budget" value={lead.budget ?? ''} />
          <Field label="Location" value={lead.location ?? ''} />
          <Field label="Timeline" value={lead.timeline ?? ''} />
          <Field label="Source" value={lead.source ?? ''} />
        </div>

        {lead.message && (
          <div className="ops-message-block">
            <span className="ops-field-label">Message</span>
            <p>{lead.message}</p>
          </div>
        )}

        <div className="ops-status-block">
          <span className="ops-field-label">Update status</span>
          <div className="ops-status-options" role="radiogroup" aria-label="Update lead status">
            {LEAD_STATUSES.map((status) => (
              <button
                key={status}
                className={`ops-status-option ops-status-option-${status} ${active === status ? 'is-active' : ''}`}
                role="radio"
                aria-checked={active === status}
                disabled={isUpdating}
                onClick={() => updateStatus(status)}
              >
                <span className="ops-badge-dot" aria-hidden="true" />
                {LEAD_STATUS_LABELS[status]}
              </button>
            ))}
          </div>
        </div>

        <div className="ops-drawer-meta">
          <span>
            Source <b>{lead.source || '—'}</b>
          </span>
          <span>
            Created <b>{formatDate(lead.created_at)}</b>
          </span>
          <span>
            Updated <b>{formatDate(lead.updated_at)}</b>
          </span>
        </div>
      </aside>
    </div>
  )
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
