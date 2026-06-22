import { cn } from '@/lib/cn';

/* ----------------------------------- SplitView -------------------------------- */

export interface SplitViewProps {
  left: React.ReactNode;
  right: React.ReactNode;
  /** Left column width on large screens. */
  leftWidth?: 'sm' | 'md' | 'lg';
  className?: string;
}

const leftWidthMap = { sm: 'lg:w-72', md: 'lg:w-96', lg: 'lg:w-[28rem]' };

/** Two-column split with a fixed-width side column and fluid main column. */
export function SplitView({ left, right, leftWidth = 'md', className }: SplitViewProps) {
  return (
    <div className={cn('flex flex-col gap-6 lg:flex-row', className)}>
      <div className={cn('shrink-0', leftWidthMap[leftWidth])}>{left}</div>
      <div className="min-w-0 flex-1">{right}</div>
    </div>
  );
}

/* ---------------------------------- MasterDetail ------------------------------ */

export interface MasterDetailProps {
  list: React.ReactNode;
  detail: React.ReactNode;
  /** When true, hides the list on small screens to show only the detail. */
  detailOpenOnMobile?: boolean;
  className?: string;
}

/** Master list + detail pane, the canonical recruiting workspace layout. */
export function MasterDetail({ list, detail, detailOpenOnMobile, className }: MasterDetailProps) {
  return (
    <div className={cn('flex h-full min-h-0 overflow-hidden rounded-lg border border-border bg-surface', className)}>
      <div
        className={cn(
          'flex w-full shrink-0 flex-col overflow-y-auto scrollbar-thin border-r border-border md:w-80 lg:w-96',
          detailOpenOnMobile && 'hidden md:flex',
        )}
      >
        {list}
      </div>
      <div className={cn('min-w-0 flex-1 overflow-y-auto scrollbar-thin', !detailOpenOnMobile && 'hidden md:block')}>
        {detail}
      </div>
    </div>
  );
}

/* --------------------------------- WorkspaceGrid ------------------------------ */

export interface WorkspaceGridProps {
  children: React.ReactNode;
  /** Number of columns on large screens. */
  columns?: 2 | 3 | 4 | 12;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

const colsMap = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  12: 'lg:grid-cols-12',
};
const gapMap = { sm: 'gap-3', md: 'gap-5', lg: 'gap-6' };

/** Responsive dashboard grid. Children may use col-span utilities for the 12-col variant. */
export function WorkspaceGrid({ children, columns = 3, gap = 'md', className }: WorkspaceGridProps) {
  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2', colsMap[columns], gapMap[gap], className)}>
      {children}
    </div>
  );
}

/* ---------------------------------- ReportLayout ------------------------------ */

export interface ReportLayoutProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
  toc?: { id: string; label: string }[];
  children: React.ReactNode;
  className?: string;
}

/** Editorial, print-friendly report layout with an optional table of contents. */
export function ReportLayout({ title, subtitle, meta, toc, children, className }: ReportLayoutProps) {
  return (
    <div className={cn('mx-auto w-full max-w-content px-6 py-10 lg:px-10', className)}>
      <header className="border-b border-border pb-8">
        <h1 className="font-serif text-display-md font-medium tracking-tight text-fg">{title}</h1>
        {subtitle && <p className="mt-3 max-w-prose text-body-lg text-fg-muted">{subtitle}</p>}
        {meta && <div className="mt-4 flex flex-wrap items-center gap-4 text-caption text-fg-subtle">{meta}</div>}
      </header>
      <div className="flex gap-10 pt-8">
        {toc && (
          <nav aria-label="Contents" className="sticky top-24 hidden h-fit w-48 shrink-0 lg:block">
            <p className="mb-2 text-eyebrow text-fg-subtle">Contents</p>
            <ul className="flex flex-col gap-1.5 border-l border-border">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="-ml-px block border-l border-transparent pl-3 text-body-sm text-fg-muted transition-colors hover:border-brand hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
