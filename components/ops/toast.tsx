'use client'

import { useEffect } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'

export type ToastData = { id: number; text: string; tone: 'success' | 'error' }

export function ToastStack({ toasts, onDismiss }: { toasts: ToastData[]; onDismiss: (id: number) => void }) {
  return (
    <div className="ops-toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  )
}

function Toast({ toast, onDismiss }: { toast: ToastData; onDismiss: (id: number) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3500)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  return (
    <div className={`ops-toast ops-toast-${toast.tone}`} role="alert">
      {toast.tone === 'success' ? (
        <CheckCircle2 size={16} aria-hidden="true" />
      ) : (
        <XCircle size={16} aria-hidden="true" />
      )}
      <span>{toast.text}</span>
    </div>
  )
}
