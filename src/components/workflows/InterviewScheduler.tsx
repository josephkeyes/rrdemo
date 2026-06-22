import { useState } from 'react';
import { Clock, Video, MapPin, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Card } from '../data-display/Card';
import { Avatar, AvatarGroup } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import { Button } from '../foundations/Button';

export interface Interview {
  id: string;
  candidate: string;
  candidateAvatar?: string;
  role: string;
  date: string; // e.g. "Mon 24"
  time: string; // e.g. "10:00"
  duration: string;
  mode: 'video' | 'onsite';
  panel: { name: string; src?: string }[];
  status: 'confirmed' | 'tentative' | 'requested';
}

const statusVariant = {
  confirmed: 'success' as const,
  tentative: 'warning' as const,
  requested: 'info' as const,
};

export interface InterviewSchedulerProps {
  interviews: Interview[];
  slots?: string[];
  onSchedule?: () => void;
  className?: string;
}

/** A day-grouped interview schedule with available-slot picker. */
export function InterviewScheduler({
  interviews,
  slots = ['09:00', '10:30', '13:00', '14:30', '16:00'],
  onSchedule,
  className,
}: InterviewSchedulerProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <div className={cn('grid gap-6 lg:grid-cols-[1fr_18rem]', className)}>
      <div className="flex flex-col gap-3">
        {interviews.map((iv) => (
          <Card key={iv.id} padding="sm" className="flex items-center gap-4">
            <div className="grid w-14 shrink-0 place-items-center rounded-md bg-surface-sunken py-2 text-center">
              <span className="text-caption text-fg-subtle">{iv.date.split(' ')[0]}</span>
              <span className="text-h4 font-semibold leading-none text-fg">{iv.date.split(' ')[1]}</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Avatar name={iv.candidate} src={iv.candidateAvatar} size="xs" />
                <p className="truncate text-body-sm font-semibold text-fg">{iv.candidate}</p>
                <Badge size="sm" variant={statusVariant[iv.status]}>
                  {iv.status}
                </Badge>
              </div>
              <p className="mt-0.5 truncate text-caption text-fg-muted">{iv.role}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-fg-subtle">
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3" />
                  {iv.time} · {iv.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  {iv.mode === 'video' ? <Video className="size-3" /> : <MapPin className="size-3" />}
                  {iv.mode === 'video' ? 'Video' : 'On-site'}
                </span>
              </div>
            </div>
            <AvatarGroup people={iv.panel} size="xs" max={3} />
          </Card>
        ))}
      </div>

      <Card className="flex h-fit flex-col gap-3">
        <p className="text-eyebrow text-accent">Available slots</p>
        <div className="flex flex-col gap-1.5">
          {slots.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={cn(
                'flex items-center justify-between rounded-md border px-3 py-2 text-body-sm transition-colors',
                selectedSlot === slot
                  ? 'border-brand bg-primary-50 text-primary-800'
                  : 'border-border text-fg-muted hover:border-border-strong hover:text-fg',
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Clock className="size-3.5" />
                {slot}
              </span>
              {selectedSlot === slot && <span className="text-caption font-medium">Selected</span>}
            </button>
          ))}
        </div>
        <Button leadingIcon={<Plus />} disabled={!selectedSlot} onClick={onSchedule} fullWidth>
          Schedule interview
        </Button>
      </Card>
    </div>
  );
}
