import {
  Link,
  Outlet,
  createFileRoute,
  redirect,
  useLocation,
  useRouter,
} from '@tanstack/react-router'
import { LogOut } from 'lucide-react'

import { ThemeToggle } from '#/components/theme-toggle'
import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import { TooltipProvider } from '#/components/ui/tooltip'
import { authClient } from '#/lib/auth-client'

// Pathless layout: every route under src/routes/_app/ requires a session
// and renders inside the app shell (top bar + page).
export const Route = createFileRoute('/_app')({
  beforeLoad: ({ context }) => {
    if (!context.user) throw redirect({ to: '/login' })
    return { user: context.user }
  },
  component: AppShell,
})

// Top-bar navigation. `admin: true` hides the item from non-admins;
// the route itself must still guard access. `also` marks the item active under
// other path prefixes too (book pages belong to the Library).
const navItems = [
  { to: '/', label: 'Library', exact: true, also: '/books/' },
  { to: '/market', label: 'Market', admin: true },
  { to: '/settings', label: 'Settings' },
] as const

function AppShell() {
  const { user } = Route.useRouteContext()
  const router = useRouter()
  const pathname = useLocation({ select: (location) => location.pathname })

  async function signOut() {
    await authClient.signOut()
    await router.invalidate()
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen">
        <header className="border-b">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-4">
            <Link
              to="/"
              className="flex items-center gap-2 font-serif text-xl font-semibold"
            >
              <img src="/logo.png" alt="" className="size-8" />
              Bookserve
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              {navItems
                .filter((item) => !('admin' in item) || user.role === 'admin')
                .map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: 'exact' in item }}
                    data-also-active={
                      'also' in item && pathname.startsWith(item.also)
                        ? true
                        : undefined
                    }
                    className="rounded-md px-2.5 py-1 text-muted-foreground transition-colors hover:text-foreground data-[also-active]:bg-accent data-[also-active]:text-foreground data-[status=active]:bg-accent data-[status=active]:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
            </nav>
            <div className="ml-auto flex items-center gap-6">
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    aria-label="Account"
                    className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-primary font-medium text-primary-foreground uppercase">
                        {user.username[0]}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-44">
                  <DropdownMenuLabel className="font-normal">
                    <div className="font-medium">{user.username}</div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {user.role}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={signOut}>
                    <LogOut />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <Outlet />
      </div>
    </TooltipProvider>
  )
}
