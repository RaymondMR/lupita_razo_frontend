import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark')
  localStorage.setItem('theme', isDark ? 'dark' : 'light')
  return isDark
}

/** Toggle de tema (clase .dark persistida — DESIGN_SPEC §7.5). */
export function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  return (
    <button
      type="button"
      onClick={() => setDark(toggleTheme())}
      aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-white/40 transition-colors hover:bg-white/10"
    >
      {dark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  )
}
