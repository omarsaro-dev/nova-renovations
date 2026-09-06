'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export type LoginState = { error?: string } | undefined

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const password = formData.get('password')
  const expected = process.env.OPS_DASHBOARD_PASSWORD

  if (typeof password === 'string' && expected && password === expected) {
    const cookieStore = await cookies()
    cookieStore.set('ops_auth', 'granted', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 8,
      path: '/',
    })
    redirect('/ops')
  }

  return { error: 'Incorrect access code.' }
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete('ops_auth')
  redirect('/login')
}
