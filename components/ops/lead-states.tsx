'use client'

import Link from 'next/link'
import { Inbox, RefreshCw, Workflow } from 'lucide-react'

export function LeadsErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="ops-state-block ops-error-block" role="alert">
      <span className="ops-state-icon"><Inbox size={22} /></span>
      <h3>Unable to load leads.</h3>
      <p>We could not reach the Supabase connection. Check the connection and try again.</p>
      <button className="ops-button" onClick={onRetry}>
        <RefreshCw size={15} aria-hidden="true" /> Retry
      </button>
    </div>
  )
}

export function LeadsEmptyState({ fanned = false }: { fanned?: boolean }) {
  return (
    <div className="ops-state-block">
      <span className="ops-state-icon"><Inbox size={22} /></span>
      <h3>{fanned ? 'No matching leads' : 'No leads yet.'}</h3>
      <p>New inquiries from the NOVA Renovations website will appear here.</p>
      <Link className="ops-button" href="/ops/automation">
        <Workflow size={15} aria-hidden="true" /> View Automation
      </Link>
    </div>
  )
}
