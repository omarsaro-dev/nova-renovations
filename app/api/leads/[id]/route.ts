import { createServiceClient } from '@/lib/supabase/server'
import { LEAD_STATUSES, type LeadStatus } from '@/lib/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === 'string' && (LEAD_STATUSES as string[]).includes(value)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params

  let body: { status?: string }
  try {
    body = await request.json()
  } catch {
    return Response.json({ status: 'error', message: 'Invalid request body.' }, { status: 400 })
  }

  if (!isLeadStatus(body.status)) {
    return Response.json(
      { status: 'error', message: 'Invalid lead status.' },
      { status: 400 },
    )
  }

  const newStatus = body.status

  try {
    const supabase = createServiceClient()

    const { data: existing, error: fetchError } = await supabase
      .from('leads')
      .select('*')
      .eq('id', id)
      .single()

    if (fetchError || !existing) {
      return Response.json({ status: 'error', message: 'Lead not found.' }, { status: 404 })
    }

    const now = new Date().toISOString()
    const { data: updated, error: updateError } = await supabase
      .from('leads')
      .update({ lead_status: newStatus, updated_at: now })
      .eq('id', id)
      .select('*')
      .single()

    if (updateError) {
      console.error('[lead-status] update error:', updateError)
      return Response.json({ status: 'error', message: 'Unable to update lead.' }, { status: 500 })
    }

    const previousStatus = existing.lead_status ?? 'new'
    const webhookUrl = process.env.N8N_LEAD_STATUS_WEBHOOK_URL

    let webhookResult: { sent: boolean; error?: string } = { sent: false }
    if (webhookUrl && previousStatus !== newStatus) {
      try {
        const payload = {
          leadId: existing.id,
          previousStatus,
          newStatus,
          name: existing.name ?? '',
          email: existing.email ?? '',
          phone: existing.phone ?? '',
          service: existing.service ?? '',
          leadScore: existing.lead_score ?? 0,
          changedAt: now,
          source: 'flowgrid-operations-dashboard',
        }
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(8000),
        })
        webhookResult =
          res.ok || res.status === 404
            ? { sent: true }
            : { sent: false, error: `webhook returned ${res.status}` }
      } catch (err) {
        webhookResult = {
          sent: false,
          error: err instanceof Error ? err.message : 'webhook failed',
        }
      }
    }

    return Response.json(
      {
        status: 'ok',
        lead: updated,
        previousStatus,
        webhook: webhookResult,
      },
      { status: 200 },
    )
  } catch (err) {
    console.error('[lead-status] unexpected error:', err)
    return Response.json({ status: 'error', message: 'Unable to update lead.' }, { status: 500 })
  }
}
