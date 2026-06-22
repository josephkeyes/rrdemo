import { FileText, MessageSquare, CalendarCheck, Mail, ArrowRightLeft, ClipboardCheck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatRelativeTime } from '@/lib/format';
import { Avatar } from '../foundations/Avatar';
import type { ActivityItem } from '@/types';

const typeIcon: Record<ActivityItem['type'], React.ReactNode> = {
  note: <MessageSquare className="size-3.5" />,
  interview: <CalendarCheck className="size-3.5" />,
  'stage-change': <ArrowRightLeft className="size-3.5" />,
  email: <Mail className="size-3.5" />,
  document: <FileText className="size-3.5" />,
  assessment: <ClipboardCheck className="size-3.5" />,
};

export interface ActivityFeedProps {
  items: ActivityItem[];
  className?: string;
}

export function ActivityFeed({ items, className }: ActivityFeedProps) {
  return (
    <ul className={cn('flex flex-col', className)}>
      {items.map((item, i) => (
        <li key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
          {i < items.length - 1 && (
            <span className="absolute left-[19px] top-10 h-[calc(100%-1.5rem)] w-px bg-border" aria-hidden />
          )}
          <div className="relative">
            <Avatar name={item.actor} size="sm" />
            <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full bg-surface text-fg-subtle ring-1 ring-border">
              {typeIcon[item.type]}
            </span>
          </div>
          <div className="flex-1 pt-0.5">
            <p className="text-body-sm text-fg">
              <span className="font-semibold">{item.actor}</span> {item.summary}
            </p>
            <div className="mt-0.5 flex items-center gap-2 text-caption text-fg-subtle">
              <time dateTime={item.timestamp}>{formatRelativeTime(item.timestamp)}</time>
              {item.meta && (
                <>
                  <span aria-hidden>·</span>
                  <span>{item.meta}</span>
                </>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
