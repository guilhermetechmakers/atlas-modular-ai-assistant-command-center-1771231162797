import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  BookOpen,
  Calendar,
  Wallet,
  Bot,
  Settings,
  Shield,
  Menu,
  ChevronLeft,
  Search,
  ClipboardList,
} from 'lucide-react'

const SIDEBAR_STORAGE_KEY = 'atlas-sidebar-collapsed'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/dashboard/content', label: 'Content', icon: FileText },
  { to: '/dashboard/research', label: 'Research', icon: BookOpen },
  { to: '/dashboard/calendar', label: 'Calendar & Travel', icon: Calendar },
  { to: '/dashboard/finance', label: 'Finance', icon: Wallet },
  { to: '/dashboard/agents', label: 'Agent Builder', icon: Bot },
]
const bottomItems = [
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
  { to: '/dashboard/admin', label: 'Admin', icon: Shield },
]

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SIDEBAR_STORAGE_KEY) ?? 'false')
    } catch {
      return false
    }
  })
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(collapsed))
  }, [collapsed])

  const NavList = ({ onItemClick }: { onItemClick?: () => void }) => (
    <>
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onItemClick}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/15 text-primary border-l-2 border-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )
          }
        >
          <Icon className="h-5 w-5 shrink-0" />
          {!collapsed && <span>{label}</span>}
        </NavLink>
      ))}
      <Separator className="my-2" />
      {bottomItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onItemClick}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/15 text-primary border-l-2 border-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )
          }
        >
          <Icon className="h-5 w-5 shrink-0" />
          {!collapsed && <span>{label}</span>}
        </NavLink>
      ))}
    </>
  )

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden md:flex flex-col border-r border-border bg-card transition-[width] duration-300',
          collapsed ? 'w-[72px]' : 'w-56'
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {!collapsed && (
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="font-semibold text-foreground hover:text-primary transition-colors"
            >
              Atlas
            </button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed((prev: boolean) => !prev)}
            className="shrink-0"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft
              className={cn('h-5 w-5 transition-transform', collapsed && 'rotate-180')}
            />
          </Button>
        </div>
        <nav className="flex-1 overflow-y-auto p-2">
          <NavList />
        </nav>
      </aside>

      {/* Mobile: sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex h-14 items-center border-b border-border px-4 font-semibold">
            Atlas
          </div>
          <nav className="p-2">
            <NavList onItemClick={() => setMobileOpen(false)} />
          </nav>
        </SheetContent>
      </Sheet>

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border bg-card px-4">
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <div className="flex-1 flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2 text-sm text-muted-foreground focus-within:text-foreground focus-within:ring-2 focus-within:ring-primary/20">
            <Search className="h-4 w-4 shrink-0" />
            <input
              type="search"
              placeholder="Search repos, notes, events..."
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
              aria-label="Global search"
            />
          </div>
          <NavLink
            to="/dashboard/audit"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ClipboardList className="h-4 w-4" />
            <span className="hidden sm:inline">Audit</span>
          </NavLink>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
