'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { supabaseBrowser, hasPublicClient } from '@/lib/supabase/client'
import type { Lead } from '@/lib/types'

export type LeadsQuery = {
  q: string
  status: string
  service: string
}

export type LeadsState = {
  leads: Lead[]
  total: number
  counts: Record<string, number>
  services: string[]
}

type Status = 'loading' | 'ready' | 'error'

export function useLeads(
  query: LeadsQuery,
  opts: { live?: boolean } = {},
) {
  const [state, setState] = useState<LeadsState>({ leads: [], total: 0, counts: {}, services: [] })
  const [status, setStatus] = useState<Status>('loading')
  const [refreshing, setRefreshing] = useState(false)
  const [live, setLive] = useState(!!opts.live && hasPublicClient)
  const abortRef = useRef<AbortController | null>(null)
  const queryRef = useRef(query)
  queryRef.current = query

  const fetchLeads = useCallback(async (isRefresh = false) => {
    const params = new URLSearchParams()
    if (queryRef.current.q) params.set('q', queryRef.current.q)
    if (queryRef.current.status !== 'all') params.set('status', queryRef.current.status)
    if (queryRef.current.service !== 'all') params.set('service', queryRef.current.service)

    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    if (isRefresh) setRefreshing(true)
    else setStatus('loading')

    try {
      const res = await fetch(`/api/leads?${params.toString()}`, {
        signal: controller.signal,
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.message ?? 'Unable to load leads.')
      const counts = json.counts ?? {}
      setState({
        leads: json.leads ?? [],
        total: json.total ?? 0,
        counts: {
          new: counts.new ?? 0,
          hot: counts.hot ?? 0,
          warm: counts.warm ?? 0,
          cold: counts.cold ?? 0,
          ...counts,
        },
        services: json.services ?? [],
      })
      setStatus('ready')
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setStatus('error')
    } finally {
      if (isRefresh) setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchLeads(false)
  }, [fetchLeads])

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort()
    }
  }, [])

  useEffect(() => {
    if (!(opts.live && hasPublicClient && supabaseBrowser)) return
    const client = supabaseBrowser
    setLive(true)

    const channel = client
      .channel('ops-leads-feed')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leads' },
        () => {
          fetchLeads(true)
        },
      )
      .subscribe()

    return () => {
      client.removeChannel(channel)
    }
  }, [opts.live, fetchLeads])

  const refresh = useCallback(() => fetchLeads(true), [fetchLeads])

  return { ...state, status, refreshing, live, refresh }
}
