import 'server-only'

import { createServiceClient, hasServiceClient } from './supabase/server'

export type IntegrationState = 'connected' | 'not-configured' | 'error'

export type OpsConfig = {
  supabase: {
    state: IntegrationState
    label: string
    detail: string
  }
  n8n: {
    state: IntegrationState
    label: string
    detail: string
  }
  telegram: {
    state: IntegrationState
    label: string
    detail: string
  }
  configurable: boolean
}

export async function getOpsConfig(): Promise<OpsConfig> {
  const n8nUrl = process.env.N8N_LEAD_STATUS_WEBHOOK_URL
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN ?? ''
  const telegramChatId = process.env.TELEGRAM_CHAT_ID ?? ''

  let supabaseDetail = 'Not configured'
  if (hasServiceClient) {
    try {
      const supabase = createServiceClient()
      const { error } = await supabase.from('leads').select('id', { count: 'exact', head: true })
      supabaseDetail = error ? 'Connected (no leads read permission)' : 'Connected'
    } catch {
      supabaseDetail = 'Configuration error'
    }
  }

  return {
    supabase: {
      state: hasServiceClient ? (supabaseDetail === 'Configuration error' ? 'error' : 'connected') : 'not-configured',
      label: 'Supabase',
      detail: supabaseDetail,
    },
    n8n: {
      state: n8nUrl ? 'connected' : 'not-configured',
      label: 'n8n',
      detail: n8nUrl ? 'Webhook configured' : 'N8N_LEAD_STATUS_WEBHOOK_URL not set',
    },
    telegram: {
      state: telegramToken && telegramChatId ? 'connected' : 'not-configured',
      label: 'Telegram',
      detail: telegramToken && telegramChatId ? 'Bot configured' : 'Not configured (via n8n)',
    },
    configurable: true,
  }
}
