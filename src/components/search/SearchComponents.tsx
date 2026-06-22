import { useState } from 'react';
import { Search, SlidersHorizontal, Bookmark, ChevronDown, Plus, Trash2, MapPin } from 'lucide-react';
import { cn } from '@/lib/cn';
import { inputShell } from '../forms/Field';
import { Slider } from '../forms/Slider';
import { MultiSelect } from '../forms/MultiSelect';
import { Select, type SelectOption } from '../forms/Select';
import type { ComboboxOption } from '../forms/Combobox';
import { Button } from '../foundations/Button';
import { IconButton } from '../foundations/IconButton';
import { Badge } from '../foundations/Badge';
import { Drawer } from '../overlays/Drawer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../overlays/Dropdown';
import type { Seniority } from '@/types';

/* ------------------------------ CandidateSearchBar ----------------------------- */

export interface CandidateSearchBarProps {
  value: string;
  onChange: (v: string) => void;
  onOpenFilters?: () => void;
  activeFilterCount?: number;
  savedSearch?: React.ReactNode;
  className?: string;
}

export function CandidateSearchBar({
  value,
  onChange,
  onOpenFilters,
  activeFilterCount = 0,
  savedSearch,
  className,
}: CandidateSearchBarProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn(inputShell(false), 'h-11 flex-1 px-3.5')}>
        <Search className="size-4 shrink-0 text-fg-subtle" aria-hidden />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by name, company, title, or boolean query…"
          className="h-full w-full bg-transparent text-body-sm outline-none placeholder:text-fg-subtle"
          aria-label="Candidate search"
        />
      </div>
      {savedSearch}
      {onOpenFilters && (
        <Button variant="secondary" size="lg" leadingIcon={<SlidersHorizontal />} onClick={onOpenFilters}>
          Filters
          {activeFilterCount > 0 && (
            <Badge size="sm" variant="brand" className="ml-1">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      )}
    </div>
  );
}

/* ------------------------------ SavedSearchDropdown ---------------------------- */

export interface SavedSearch {
  id: string;
  name: string;
  count?: number;
}

export function SavedSearchDropdown({
  searches,
  onSelect,
  onSaveCurrent,
}: {
  searches: SavedSearch[];
  onSelect?: (id: string) => void;
  onSaveCurrent?: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="lg" leadingIcon={<Bookmark />} trailingIcon={<ChevronDown />}>
          Saved
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end">
        <DropdownMenuLabel>Saved searches</DropdownMenuLabel>
        {searches.map((s) => (
          <DropdownMenuItem key={s.id} onSelect={() => onSelect?.(s.id)}>
            <Bookmark className="size-4" />
            <span className="flex-1">{s.name}</span>
            {s.count != null && <span className="text-caption tabular-nums text-fg-subtle">{s.count}</span>}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onSaveCurrent}>
          <Plus className="size-4" />
          Save current search
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* -------------------------------- SenioritySelector ---------------------------- */

const SENIORITIES: Seniority[] = ['Board', 'C-Suite', 'EVP', 'SVP', 'VP', 'Director'];

export function SenioritySelector({
  value,
  onChange,
}: {
  value: Seniority[];
  onChange: (value: Seniority[]) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {SENIORITIES.map((s) => {
        const active = value.includes(s);
        return (
          <button
            key={s}
            onClick={() => onChange(active ? value.filter((x) => x !== s) : [...value, s])}
            className={cn(
              'rounded-pill border px-3 py-1.5 text-body-sm font-medium transition-colors',
              active
                ? 'border-brand bg-brand text-brand-fg'
                : 'border-border-strong bg-surface text-fg-muted hover:border-brand hover:text-fg',
            )}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------ SkillsTaxonomyPicker --------------------------- */

export function SkillsTaxonomyPicker({
  options,
  value,
  onChange,
}: {
  options: ComboboxOption[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return <MultiSelect options={options} value={value} onChange={onChange} placeholder="Add competencies & skills…" />;
}

/* ------------------------------ TalentPoolSelector ----------------------------- */

export function TalentPoolSelector({
  pools,
  value,
  onChange,
}: {
  pools: SelectOption[];
  value?: string;
  onChange: (v: string) => void;
}) {
  return <Select options={pools} value={value} onValueChange={onChange} placeholder="Select talent pool…" />;
}

/* ------------------------------ LocationRadiusSelector ------------------------- */

export function LocationRadiusSelector({
  location,
  onLocationChange,
  radius,
  onRadiusChange,
}: {
  location: string;
  onLocationChange: (v: string) => void;
  radius: number;
  onRadiusChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className={cn(inputShell(false), 'h-10 px-3')}>
        <MapPin className="size-4 text-fg-subtle" />
        <input
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="City, region, or country"
          className="h-full w-full bg-transparent text-body-sm outline-none placeholder:text-fg-subtle"
          aria-label="Location"
        />
      </div>
      <Slider
        value={[radius]}
        onValueChange={(v) => onRadiusChange(v[0])}
        min={0}
        max={250}
        step={10}
        showValue
        formatValue={(v) => `${v} mi`}
      />
    </div>
  );
}

/* ------------------------------ BooleanSearchBuilder --------------------------- */

export interface BooleanClause {
  id: string;
  operator: 'AND' | 'OR' | 'NOT';
  field: string;
  value: string;
}

const FIELD_OPTIONS: SelectOption[] = [
  { value: 'title', label: 'Title' },
  { value: 'company', label: 'Company' },
  { value: 'skill', label: 'Skill' },
  { value: 'industry', label: 'Industry' },
  { value: 'location', label: 'Location' },
];

const OPERATORS: SelectOption[] = [
  { value: 'AND', label: 'AND' },
  { value: 'OR', label: 'OR' },
  { value: 'NOT', label: 'NOT' },
];

export function BooleanSearchBuilder({
  clauses,
  onChange,
}: {
  clauses: BooleanClause[];
  onChange: (clauses: BooleanClause[]) => void;
}) {
  function update(id: string, patch: Partial<BooleanClause>) {
    onChange(clauses.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }
  function add() {
    onChange([
      ...clauses,
      { id: crypto.randomUUID(), operator: 'AND', field: 'title', value: '' },
    ]);
  }
  return (
    <div className="flex flex-col gap-2">
      {clauses.map((clause, i) => (
        <div key={clause.id} className="flex items-center gap-2">
          <div className="w-20 shrink-0">
            {i === 0 ? (
              <span className="grid h-10 place-items-center text-caption font-medium text-fg-subtle">WHERE</span>
            ) : (
              <Select
                size="sm"
                options={OPERATORS}
                value={clause.operator}
                onValueChange={(v) => update(clause.id, { operator: v as BooleanClause['operator'] })}
              />
            )}
          </div>
          <div className="w-32 shrink-0">
            <Select
              size="sm"
              options={FIELD_OPTIONS}
              value={clause.field}
              onValueChange={(v) => update(clause.id, { field: v })}
            />
          </div>
          <div className={cn(inputShell(false), 'h-8 flex-1 px-2.5')}>
            <input
              value={clause.value}
              onChange={(e) => update(clause.id, { value: e.target.value })}
              placeholder="Value…"
              className="h-full w-full bg-transparent text-body-sm outline-none"
            />
          </div>
          <IconButton
            label="Remove clause"
            size="sm"
            variant="ghost"
            onClick={() => onChange(clauses.filter((c) => c.id !== clause.id))}
          >
            <Trash2 />
          </IconButton>
        </div>
      ))}
      <Button variant="tertiary" size="sm" leadingIcon={<Plus />} onClick={add} className="self-start">
        Add condition
      </Button>
    </div>
  );
}

/* --------------------------------- FilterDrawer -------------------------------- */

export interface FilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply?: () => void;
  onClear?: () => void;
  children: React.ReactNode;
}

export function FilterDrawer({ open, onOpenChange, onApply, onClear, children }: FilterDrawerProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title="Refine candidates"
      description="Narrow your talent pool with structured filters."
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClear}>
            Clear all
          </Button>
          <Button
            onClick={() => {
              onApply?.();
              onOpenChange(false);
            }}
          >
            Apply filters
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">{children}</div>
    </Drawer>
  );
}

/** A labeled group used inside the filter drawer. */
export function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-eyebrow text-fg-subtle">{label}</p>
      {children}
    </div>
  );
}
