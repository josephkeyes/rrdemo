import { cn } from '@/lib/cn';
import { Page, PageHeader, type PageHeaderProps } from './AppShell';

export interface DashboardShellProps extends PageHeaderProps {
  children: React.ReactNode;
  /** Optional filter bar rendered between header and content. */
  filterBar?: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

/** Convenience composition: a page header plus a spaced dashboard body. */
export function DashboardShell({
  children,
  filterBar,
  className,
  contentClassName,
  ...header
}: DashboardShellProps) {
  return (
    <Page width="full" className={cn('max-w-content', className)}>
      <PageHeader {...header} />
      {filterBar && (
        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface p-2">
          {filterBar}
        </div>
      )}
      <div className={cn('mt-8 flex flex-col gap-8', contentClassName)}>{children}</div>
    </Page>
  );
}
