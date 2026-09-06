'use client'

import { useActionState } from 'react'
import { Zap } from 'lucide-react'
import { login, type LoginState } from './actions'

export default function LoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, undefined)

  return (
    <main className="ops-login">
      <div className="ops-login-card">
        <div className="ops-login-brand">
          <span className="ops-brand-mark"><Zap size={15} /></span>
          <span className="ops-brand-name">FLOWGRID</span>
        </div>
        <p className="ops-eyebrow">INTERNAL OPERATIONS</p>
        <h1>Welcome back.</h1>
        <p className="ops-login-sub">Enter your operations access code to continue.</p>
        <form action={formAction} className="ops-login-form">
          <label htmlFor="ops-password">Access code</label>
          <input
            id="ops-password"
            name="password"
            type="password"
            placeholder="Enter access code"
            autoComplete="current-password"
            autoFocus
            required
          />
          {state?.error && (
            <p className="ops-login-error" role="alert">
              {state.error}
            </p>
          )}
          <button className="ops-button ops-login-submit" type="submit" disabled={pending}>
            {pending ? 'Signing in…' : 'Enter Operations'}
          </button>
        </form>
      </div>
    </main>
  )
}
