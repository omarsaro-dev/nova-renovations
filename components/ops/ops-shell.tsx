'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  BarChart3,
  LogOut,
  Menu,
  Package,
  Settings,
  Users,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import { logout } from '@/app/login/actions'

type NavItem = {
  href: string
  label: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  { href: '/ops', label: 'Overview', icon: <BarChart3 size={17} /> },
  { href: '/ops/leads', label: 'Leads', icon: <Users size={17} /> },
  { href: '/ops/orders', label: 'Orders', icon: <Package size={17} /> },
  { href: '/ops/automation', label: 'Automation', icon: <Workflow size={17} /> },
  { href: '/ops/analytics', label: 'Analytics', icon: <BarChart3 size={17} /> },
  { href: '/ops/settings', label: 'Settings', icon: <Settings size={17} /> },
]

export function isActivePath(pathname: string, href: string) {
  if (href === '/ops') return pathname === '/ops'
  return pathname.startsWith(href)
}

export function OpsShell({ children, gateEnabled }: { children: React.ReactNode; gateEnabled: boolean }) {
  const pathname = usePathname()
  const [navOpen, setNavOpen] = useState(false)

  function handleLogout() {
    void logout()
  }

  return (
    <div className="ops-shell">
      <aside className={`ops-sidebar ${navOpen ? 'is-open' : ''}`}>
        <div className="ops-sidebar-head">
          <Link href="/ops" className="ops-brand" onClick={() => setNavOpen(false)}>
            <span className="ops-brand-mark"><Zap size={15} /></span>
            <span className="ops-brand-name">FLOWGRID</span>
          </Link>
          <button
            className="ops-icon ops-mobile-close"
            aria-label="Close navigation"
            onClick={() => setNavOpen(false)}
          >
            <X size={19} />
          </button>
        </div>
        <div className="ops-workspace">
          <span>Operations</span>
          <span className="ops-workspace-caret">⌄</span>
        </div>
        <nav className="ops-nav" aria-label="Operations navigation">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ops-nav-link ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setNavOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
        <div className="ops-sidebar-foot">
          <div className="ops-config-row">
            <span className="ops-dot" aria-hidden="true" />
            <span>Internal workspace</span>
          </div>
          {gateEnabled && (
            <button className="ops-nav-link ops-signout" onClick={() => handleLogout()}>
              <LogOut size={17} />
              <span>Sign out</span>
            </button>
          )}
        </div>
      </aside>

      {navOpen && (
        <div
          className="ops-nav-backdrop"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="ops-main">
        <header className="ops-topbar">
          <button
            className="ops-icon ops-mobile-menu"
            aria-label="Open navigation"
            aria-expanded={navOpen}
            onClick={() => setNavOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="ops-topbar-title">
            <span className="ops-eyebrow">FLOWGRID OPERATIONS</span>
            {pathname === '/ops' ? (
              <h1>Overview</h1>
            ) : (
              <h1>{navItems.find((n) => isActivePath(pathname, n.href))?.label ?? 'Overview'}</h1>
            )}
          </div>
          <div className="ops-topbar-actions" />
        </header>
        <main className="ops-content">{children}</main>
      </div>
    </div>
  )
}
