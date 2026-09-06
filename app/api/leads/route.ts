import { NextRequest } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { LEAD_STATUSES, type Lead } from '@/lib/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export type LeadsApiResponse = {
  leads: Lead[]
  total: number
  counts: Record<string, number>
  status: 'ok'
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = (searchParams.get('q') ?? '').trim().toLowerCase()
  const status = searchParams.get('status') ?? 'all'
  const service = searchParams.get('service') ?? 'all'

  try {
    const supabase = createServiceClient()

    const { data: rows, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[leads] fetch error:', error)
      return Response.json(
        { status: 'error', message: 'Unable to load leads.' },
        { status: 500 },
      )
    }

    const leads = (rows ?? []) as Lead[]

    const counts: Record<string, number> = {}
    for (const s of LEAD_STATUSES) {
      counts[s] = leads.filter((l) => l.lead_status === s).length
    }

    const filtered = leads.filter((lead) => {
      const matchesStatus = status === 'all' || lead.lead_status === status
      const matchesService = service === 'all' || lead.service === service
      const haystack = `${lead.name} ${lead.email} ${lead.phone ?? ''} ${lead.service ?? ''}`
        .toLowerCase()
      const matchesQuery = query === '' || haystack.includes(query)
      return matchesStatus && matchesService && matchesQuery
    })

    const services = Array.from(
      new Set(leads.map((l) => l.service).filter((s): s is string => Boolean(s))),
    ).sort()

    const response: LeadsApiResponse = {
      leads: filtered,
      total: filtered.length,
      counts,
      status: 'ok',
    }
    return Response.json({ ...response, services }, { status: 200 })
  } catch (err) {
    console.error('[leads] unexpected error:', err)
    return Response.json(
      { status: 'error', message: 'Unable to load leads.' },
      { status: 500 },
    )
  }
}
