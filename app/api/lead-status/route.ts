import { LEAD_STATUSES } from '@/lib/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ status: 'error', message: 'Invalid request body.' }, { status: 400 })
  }

  const newStatus = body?.newStatus
  if (typeof newStatus !== 'string' || !(LEAD_STATUSES as string[]).includes(newStatus)) {
    return Response.json({ status: 'error', message: 'Invalid lead status.' }, { status: 400 })
  }

  const webhookUrl = process.env.N8N_LEAD_STATUS_WEBHOOK_URL
  if (!webhookUrl) {
    return Response.json(
      { status: 'not-configured', message: 'N8N_LEAD_STATUS_WEBHOOK_URL is not configured.' },
      { status: 501 },
    )
  }

  const payload = {
    leadId: body?.leadId ?? null,
    previousStatus: body?.previousStatus ?? null,
    newStatus,
    name: body?.name ?? '',
    email: body?.email ?? '',
    phone: body?.phone ?? '',
    service: body?.service ?? '',
    leadScore: body?.leadScore ?? 0,
    changedAt: new Date().toISOString(),
    source: 'flowgrid-operations-dashboard',
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    })

    if (res.ok || res.status === 404) {
      return Response.json({ status: 'ok', sent: true }, { status: 200 })
    }
    return Response.json(
      { status: 'error', sent: false, message: `Webhook returned ${res.status}` },
      { status: 502 },
    )
  } catch (err) {
    return Response.json(
      {
        status: 'error',
        sent: false,
        message: err instanceof Error ? err.message : 'Webhook request failed',
      },
      { status: 502 },
    )
  }
}
