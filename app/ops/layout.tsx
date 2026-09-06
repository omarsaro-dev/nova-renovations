import { OpsShell } from '@/components/ops/ops-shell'

export const metadata = {
  title: 'FlowGrid Operations',
  description: 'Internal operations dashboard for the NOVA Renovations lead pipeline.',
}

export default function OpsLayout({ children }: { children: React.ReactNode }) {
  return (
    <OpsShell gateEnabled={Boolean(process.env.OPS_DASHBOARD_PASSWORD)}>
      {children}
    </OpsShell>
  )
}
