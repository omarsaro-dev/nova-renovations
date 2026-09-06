'use client'

export function KpiCardSkeleton() {
  return (
    <div className="ops-kpi" aria-busy="true">
      <span className="ops-skel ops-skel-icon" />
      <span className="ops-skel ops-skel-line ops-skel-short" style={{ width: 70 }} />
      <span className="ops-skel ops-skel-line" style={{ width: 40, height: 30 }} />
    </div>
  )
}

export function KpiCard({
  label,
  value,
  accent = false,
  hint,
}: {
  label: string
  value: number | string
  accent?: boolean
  hint?: string
}) {
  return (
    <div className={`ops-kpi ${accent ? 'accent' : ''}`}>
      <p className="ops-kpi-label">{label}</p>
      <strong className="ops-kpi-value">{value}</strong>
      {hint && <span className="ops-kpi-hint">{hint}</span>}
    </div>
  )
}
