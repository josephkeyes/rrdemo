import { Search, Bell, PanelLeft, Sun, Moon, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton } from '../foundations/IconButton';
import { Avatar } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../overlays/Dropdown';

export interface TopNavProps {
  onToggleSidebar?: () => void;
  onOpenCommand?: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  user: { name: string; email: string; role?: string; avatarUrl?: string };
  notificationCount?: number;
  className?: string;
}

/** The RRA wordmark — restrained, serif, institutional. */
export function Wordmark({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="grid size-8 place-items-center rounded-sm bg-brand text-brand-fg font-serif text-body-lg font-semibold">
        R
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-serif text-body font-semibold tracking-tight', inverse ? 'text-fg-on-inverse' : 'text-fg')}>
          Russell Reynolds
        </span>
        <span className={cn('text-[10px] uppercase tracking-[0.18em]', inverse ? 'text-fg-on-inverse-muted' : 'text-fg-subtle')}>
          Advisory Platform
        </span>
      </span>
    </div>
  );
}

export function TopNav({
  onToggleSidebar,
  onOpenCommand,
  theme = 'light',
  onToggleTheme,
  user,
  notificationCount,
  className,
}: TopNavProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-[100] flex h-16 items-center gap-3 border-b border-border bg-surface px-4',
        className,
      )}
    >
      {onToggleSidebar && (
        <IconButton label="Toggle navigation" variant="ghost" size="sm" onClick={onToggleSidebar}>
          <PanelLeft />
        </IconButton>
      )}
      <Wordmark className="mr-2" />

      {/* Command / search trigger */}
      <button
        onClick={onOpenCommand}
        className="ml-2 hidden h-9 flex-1 max-w-md items-center gap-2 rounded-md border border-border bg-surface-sunken px-3 text-body-sm text-fg-subtle transition-colors hover:border-border-strong md:flex"
      >
        <Search className="size-4" />
        <span className="flex-1 text-left">Search candidates, mandates…</span>
        <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-caption">⌘K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-1">
        {onToggleTheme && (
          <IconButton label="Toggle theme" variant="ghost" size="sm" onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </IconButton>
        )}
        <div className="relative">
          <IconButton label="Notifications" variant="ghost" size="sm">
            <Bell />
          </IconButton>
          {notificationCount ? (
            <Badge
              size="sm"
              variant="error"
              className="pointer-events-none absolute -right-0.5 -top-0.5 size-4 justify-center rounded-full px-0"
            >
              {notificationCount}
            </Badge>
          ) : null}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2 rounded-md py-1 pl-1 pr-2 transition-colors hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Avatar name={user.name} src={user.avatarUrl} size="sm" />
              <span className="hidden text-left lg:block">
                <span className="block text-body-sm font-medium leading-tight text-fg">{user.name}</span>
                {user.role && <span className="block text-caption leading-tight text-fg-subtle">{user.role}</span>}
              </span>
              <ChevronDown className="size-4 text-fg-subtle" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>
              <span className="block normal-case tracking-normal">
                <span className="block text-body-sm font-medium text-fg">{user.name}</span>
                <span className="block text-caption font-normal text-fg-subtle">{user.email}</span>
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile &amp; preferences</DropdownMenuItem>
            <DropdownMenuItem>Saved searches</DropdownMenuItem>
            <DropdownMenuItem>Team &amp; permissions</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
