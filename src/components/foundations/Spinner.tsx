import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

const sizeMap = { sm: 'size-4', md: 'size-6', lg: 'size-8' };

export function Spinner({ size = 'md', label = 'Loading', className }: SpinnerProps) {
  return (
    <span role="status" aria-label={label} className={cn('inline-flex text-fg-subtle', className)}>
      <Loader2 className={cn('animate-spin', sizeMap[size])} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}
