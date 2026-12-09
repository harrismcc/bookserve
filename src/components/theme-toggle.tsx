import { useEffect, useState } from 'react'
import { Moon } from 'lucide-react'

import { Switch } from '#/components/ui/switch'

// Runs in <head> before first paint: the saved choice, else the system's.
export const THEME_SCRIPT = `document.documentElement.classList.toggle('dark',localStorage.theme?localStorage.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches)`

// Switches between light and dark mode and remembers the choice per browser.
export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  function toggle(on: boolean) {
    setDark(on)
    document.documentElement.classList.toggle('dark', on)
    localStorage.theme = on ? 'dark' : 'light'
  }

  return (
    <label className="flex items-center gap-2 text-muted-foreground">
      <Moon className="size-4" />
      <Switch checked={dark} onCheckedChange={toggle} aria-label="Dark mode" />
    </label>
  )
}
