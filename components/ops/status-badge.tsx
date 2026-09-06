'use client'

import { LEAD_STATUS_LABELS, type LeadStatus } from '@/lib/types'

export const STATUS_CLASS: Record<LeadStatus, string> = {
  new: 'badge-new',
  hot: 'badge-hot',
  warm: 'badge-warm',
  cold: 'badge-cold',
}

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`ops-badge ${STATUS_CLASS[status]}`}>
      <span className="ops-badge-dot" aria-hidden="true" />
      {LEAD_STATUS_LABELS[status]}
    </span>
  )
}
