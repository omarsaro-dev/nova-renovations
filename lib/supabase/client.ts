'use client'

import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const hasPublicClient = Boolean(url && key)

export const supabaseBrowser = hasPublicClient
  ? createClient(url!, key!, {
      auth: { persistSession: false },
    })
  : null
