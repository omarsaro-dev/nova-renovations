export type LeadStatus = 'new' | 'hot' | 'warm' | 'cold'

export const LEAD_STATUSES: LeadStatus[] = ['new', 'hot', 'warm', 'cold']

export type Lead = {
  id: string
  name: string
  email: string
  phone: string | null
  service: string | null
  project_type: string | null
  budget: string | null
  location: string | null
  timeline: string | null
  message: string | null
  lead_score: number | null
  lead_status: LeadStatus
  source: string | null
  email_sent: boolean | null
  telegram_sent: boolean | null
  created_at: string
  updated_at: string
}

export type LeadPayload = Partial<
  Pick<
    Lead,
    | 'name'
    | 'email'
    | 'phone'
    | 'service'
    | 'project_type'
    | 'budget'
    | 'location'
    | 'timeline'
    | 'message'
  >
> & {
  lead_status?: LeadStatus
}

export type LeadsResponse = {
  leads: Lead[]
  total: number
}

export type IntegrationState = 'connected' | 'not-configured' | 'error'

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'New',
  hot: 'Hot',
  warm: 'Warm',
  cold: 'Cold',
}

export const IS_REALTIME_STATUSES = LEAD_STATUSES
