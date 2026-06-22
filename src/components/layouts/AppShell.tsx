import { cn } from '@/lib/cn';

export interface AppShellProps {
  topNav: React.ReactNode;
  sideNav?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/** Top-level application chrome: sticky top bar + optional side navigation. */
export function AppShell({ topNav, sideNav, children, className }: AppShellProps) {
  return (
    <div className={cn('flex h-full min-h-screen flex-col bg-canvas', className)}>
      {topNav}
      <div className="flex flex-1 overflow-hidden">
        {sideNav && (
          <aside className="hidden shrink-0 border-r border-border bg-surface md:block">
            {sideNav}
          </aside>
        )}
        <main className="flex-1 overflow-y-auto scrollbar-thin">{children}</main>
      </div>
    </div>
  );
}

export interface PageHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  actions?: React.ReactNode;
  tabs?: React.ReactNode;
  className?: string;
}

/** Standard page header with eyebrow, title, actions and optional tabs. */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  tabs,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {breadcrumbs}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          {eyebrow && <p className="text-eyebrow text-accent">{eyebrow}</p>}
          <h1 className="font-serif text-h1 font-medium tracking-tight text-fg">{title}</h1>
          {description && <p className="max-w-prose text-body text-fg-muted">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {tabs}
    </div>
  );
}

export interface PageProps {
  children: React.ReactNode;
  /** Constrain content width and center it (editorial reading layouts). */
  width?: 'full' | 'content' | 'reading';
  className?: string;
}

/** Page content container with RRA's generous margins and spacing. */
export function Page({ children, width = 'content', className }: PageProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 py-8 lg:px-10 lg:py-10',
        width === 'content' && 'max-w-content',
        width === 'reading' && 'max-w-reading',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface SectionProps {
  title?: React.ReactNode;
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, eyebrow, description, actions, children, className }: SectionProps) {
  return (
    <section className={cn('flex flex-col gap-4', className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            {eyebrow && <p className="text-eyebrow text-accent">{eyebrow}</p>}
            {title && <h2 className="text-h3 font-semibold tracking-tight text-fg">{title}</h2>}
            {description && <p className="text-body-sm text-fg-muted">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
