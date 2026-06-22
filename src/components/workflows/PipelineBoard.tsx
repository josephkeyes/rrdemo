import { useState } from 'react';
import { cn } from '@/lib/cn';
import { Badge } from '../foundations/Badge';
import { Avatar } from '../foundations/Avatar';
import { PIPELINE_STAGES, type Candidate, type PipelineStage } from '@/types';

export interface KanbanColumn<T> {
  id: string;
  label: string;
  items: T[];
}

export interface KanbanProps<T> {
  columns: KanbanColumn<T>[];
  getId: (item: T) => string;
  renderCard: (item: T) => React.ReactNode;
  onMove?: (itemId: string, toColumnId: string) => void;
  className?: string;
}

/** Generic Kanban board with native drag-and-drop between columns. */
export function Kanban<T>({ columns, getId, renderCard, onMove, className }: KanbanProps<T>) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<string | null>(null);

  return (
    <div className={cn('flex gap-4 overflow-x-auto scrollbar-thin pb-2', className)}>
      {columns.map((col) => (
        <div
          key={col.id}
          onDragOver={(e) => {
            e.preventDefault();
            setOverColumn(col.id);
          }}
          onDragLeave={() => setOverColumn((c) => (c === col.id ? null : c))}
          onDrop={() => {
            if (dragId && onMove) onMove(dragId, col.id);
            setDragId(null);
            setOverColumn(null);
          }}
          className={cn(
            'flex w-72 shrink-0 flex-col rounded-lg border bg-surface-sunken/40 transition-colors',
            overColumn === col.id ? 'border-brand bg-primary-50/40' : 'border-border',
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
            <span className="text-body-sm font-semibold text-fg">{col.label}</span>
            <Badge size="sm" variant="neutral">
              {col.items.length}
            </Badge>
          </div>
          <div className="flex flex-1 flex-col gap-2 p-2">
            {col.items.map((item) => (
              <div
                key={getId(item)}
                draggable={!!onMove}
                onDragStart={() => setDragId(getId(item))}
                onDragEnd={() => setDragId(null)}
                className={cn(
                  'rounded-md border border-border bg-surface p-3 shadow-sm transition-opacity',
                  onMove && 'cursor-grab active:cursor-grabbing',
                  dragId === getId(item) && 'opacity-40',
                )}
              >
                {renderCard(item)}
              </div>
            ))}
            {col.items.length === 0 && (
              <p className="px-2 py-6 text-center text-caption text-fg-subtle">No candidates</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export interface PipelineBoardProps {
  candidates: Candidate[];
  onMove?: (candidateId: string, stage: PipelineStage) => void;
  onCardClick?: (candidate: Candidate) => void;
  className?: string;
}

/** Recruiting pipeline board grouping candidates by stage. */
export function PipelineBoard({ candidates, onMove, onCardClick, className }: PipelineBoardProps) {
  const boardStages = PIPELINE_STAGES.filter((s) => s.id !== 'passed');
  const columns: KanbanColumn<Candidate>[] = boardStages.map((stage) => ({
    id: stage.id,
    label: stage.label,
    items: candidates.filter((c) => c.stage === stage.id),
  }));

  return (
    <Kanban
      className={className}
      columns={columns}
      getId={(c) => c.id}
      onMove={(id, col) => onMove?.(id, col as PipelineStage)}
      renderCard={(c) => (
        <button onClick={() => onCardClick?.(c)} className="w-full text-left">
          <div className="flex items-center gap-2.5">
            <Avatar name={c.name} src={c.avatarUrl} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-sm font-semibold text-fg">{c.name}</p>
              <p className="truncate text-caption text-fg-subtle">{c.title}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <Badge size="sm" variant="outline">
              {c.seniority}
            </Badge>
            <span className="text-caption font-medium tabular-nums text-fg-muted">Fit {c.fitScore}</span>
          </div>
        </button>
      )}
    />
  );
}
