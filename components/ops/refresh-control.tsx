'use client'

import { RefreshCw } from 'lucide-react'

export function RefreshControl({
  refreshing,
  live,
  onRefresh,
}: {
  refreshing: boolean
  live: boolean
  onRefresh: () => void
}) {
  return (
    <div className="ops-refresh-row">
      <span
        className={`ops-live ${live ? 'is-live' : ''}`}
        title={live ? 'Live updates enabled' : 'Realtime unavailable — refresh manually'}
      >
        <span className="ops-live-dot" aria-hidden="true" />
        {live ? 'LIVE' : 'OFFLINE'}
      </span>
      <button
        className="ops-refresh"
        onClick={onRefresh}
        disabled={refreshing}
        aria-label={refreshing ? 'Refreshing leads' : 'Refresh leads'}
      >
        <RefreshCw size={15} className={refreshing ? 'is-spinning' : ''} aria-hidden="true" />
        {refreshing ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  )
}
