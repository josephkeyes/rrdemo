import { cn } from '@/lib/cn';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Render multiple stacked lines (e.g. for paragraphs). */
  lines?: number;
}

export function Skeleton({ className, lines, ...props }: SkeletonProps) {
  if (lines && lines > 1) {
    return (
      <div className="flex flex-col gap-2" aria-hidden>
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn('h-3.5', i === lines - 1 && 'w-2/3', className)}
            {...props}
          />
        ))}
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        'relative overflow-hidden rounded-md bg-surface-sunken skeleton-shimmer',
        'h-4 w-full',
        className,
      )}
      {...props}
    />
  );
}
