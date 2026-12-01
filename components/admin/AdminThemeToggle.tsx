'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

const subscribeToMount = () => () => {}
const getClientMountSnapshot = () => true
const getServerMountSnapshot = () => false

export function AdminThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const isMounted = useSyncExternalStore(subscribeToMount, getClientMountSnapshot, getServerMountSnapshot)
  const isDark = resolvedTheme === 'dark'
  const label = isDark ? 'Activer le mode clair' : 'Activer le mode sombre'

  return <button
    type="button"
    aria-label={label}
    aria-pressed={isMounted && isDark}
    title={label}
    onClick={() => setTheme(isDark ? 'light' : 'dark')}
    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-gold px-3 text-ink transition-colors hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
  >
    {isMounted && isDark ? <Moon aria-hidden="true" className="size-5" /> : <Sun aria-hidden="true" className="size-5" />}
  </button>
}
