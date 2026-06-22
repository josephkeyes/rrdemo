import { useState } from 'react';
import { Plus, ArrowRight, Trash2, Search as SearchIcon, Sparkles } from 'lucide-react';
import { Page, PageHeader, Section } from '@/components/layouts/AppShell';
import { Card } from '@/components/data-display/Card';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Button } from '@/components/foundations/Button';
import { IconButton } from '@/components/foundations/IconButton';
import { Badge, Tag } from '@/components/foundations/Badge';
import { Avatar, AvatarGroup } from '@/components/foundations/Avatar';
import { StatusDot } from '@/components/foundations/StatusDot';
import { ProgressBar } from '@/components/foundations/Progress';
import { Skeleton } from '@/components/foundations/Skeleton';
import { Spinner } from '@/components/foundations/Spinner';
import { Tooltip } from '@/components/foundations/Tooltip';
import { Divider } from '@/components/foundations/Divider';
import { Field } from '@/components/forms/Field';
import { Input } from '@/components/forms/Input';
import { Select } from '@/components/forms/Select';
import { Combobox } from '@/components/forms/Combobox';
import { Checkbox, RadioGroup, Switch } from '@/components/forms/Choice';
import { Slider } from '@/components/forms/Slider';
import { SegmentedControl } from '@/components/forms/Toggle';
import { Modal } from '@/components/overlays/Modal';
import { palette } from '@/tokens/colors';
import { fontSize } from '@/tokens/typography';
import { skillOptions } from '@/data/mock';

const typeScale = Object.keys(fontSize) as (keyof typeof fontSize)[];

function Swatch({ name, hex }: { name: string; hex: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-border">
      <div className="h-14" style={{ backgroundColor: hex }} />
      <div className="bg-surface px-2 py-1.5">
        <p className="text-caption font-medium text-fg">{name}</p>
        <p className="text-[10px] uppercase tabular-nums text-fg-subtle">{hex}</p>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="flex flex-col gap-4">
      <p className="text-eyebrow text-accent">{title}</p>
      {children}
    </Card>
  );
}

export function DesignSystemShowcase() {
  const [modal, setModal] = useState(false);
  const [combo, setCombo] = useState('');
  const [seg, setSeg] = useState('grid');

  return (
    <Page width="full" className="max-w-content">
      <PageHeader
        eyebrow="Reference"
        title="Design System"
        description="The RRA-inspired token set and component library powering this platform."
        breadcrumbs={<Breadcrumbs items={[{ label: 'Design System' }]} />}
      />

      <div className="mt-8 flex flex-col gap-10">
        {/* Color */}
        <Section eyebrow="Tokens" title="Color">
          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2 text-body-sm font-medium text-fg-muted">Primary — institutional navy</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">
                {Object.entries(palette.primary).map(([k, v]) => (
                  <Swatch key={k} name={k} hex={v} />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-body-sm font-medium text-fg-muted">Neutral — warm paper</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-10">
                {Object.entries(palette.neutral).map(([k, v]) => (
                  <Swatch key={k} name={k} hex={v} />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-body-sm font-medium text-fg-muted">Accent</p>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(palette.accent).map(([k, v]) => (
                    <Swatch key={k} name={k} hex={v} />
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-body-sm font-medium text-fg-muted">Semantic</p>
                <div className="grid grid-cols-4 gap-2">
                  <Swatch name="success" hex={palette.semantic.success} />
                  <Swatch name="warning" hex={palette.semantic.warning} />
                  <Swatch name="error" hex={palette.semantic.error} />
                  <Swatch name="info" hex={palette.semantic.info} />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Typography */}
        <Section eyebrow="Tokens" title="Typography">
          <Card className="flex flex-col divide-y divide-border">
            {typeScale.map((token) => (
              <div key={token} className="flex items-baseline justify-between gap-6 py-3 first:pt-0 last:pb-0">
                <span
                  className={token === 'eyebrow' ? 'text-eyebrow text-fg' : 'truncate text-fg'}
                  style={{ fontSize: fontSize[token][0], lineHeight: 1.1 }}
                >
                  {token === 'eyebrow' ? 'Executive Search' : 'Leadership, by design'}
                </span>
                <span className="shrink-0 text-caption tabular-nums text-fg-subtle">{token} · {fontSize[token][0]}</span>
              </div>
            ))}
          </Card>
        </Section>

        {/* Buttons */}
        <Section eyebrow="Components" title="Buttons & Actions">
          <div className="grid gap-5 lg:grid-cols-2">
            <Block title="Variants">
              <div className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="tertiary">Tertiary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button leadingIcon={<Plus />}>New</Button>
                <Button trailingIcon={<ArrowRight />} variant="secondary">Next</Button>
                <Button loading>Saving</Button>
                <Button disabled>Disabled</Button>
              </div>
            </Block>
            <Block title="Sizes & Icon buttons">
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <IconButton label="Search" variant="secondary"><SearchIcon /></IconButton>
                <IconButton label="Add" variant="primary"><Plus /></IconButton>
                <IconButton label="Delete" variant="destructive"><Trash2 /></IconButton>
                <Button onClick={() => setModal(true)} variant="secondary" leadingIcon={<Sparkles />}>Open modal</Button>
              </div>
            </Block>
          </div>
        </Section>

        {/* Indicators */}
        <Section eyebrow="Components" title="Badges, Status & Feedback">
          <div className="grid gap-5 lg:grid-cols-3">
            <Block title="Badges & Tags">
              <div className="flex flex-wrap gap-2">
                <Badge variant="brand">Brand</Badge>
                <Badge variant="success">Active</Badge>
                <Badge variant="warning">On hold</Badge>
                <Badge variant="error">Closed</Badge>
                <Badge variant="accent">Diversity</Badge>
                <Badge variant="outline" dot>Draft</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Tag onRemove={() => {}}>Operations</Tag>
                <Tag onRemove={() => {}}>M&A</Tag>
              </div>
            </Block>
            <Block title="Avatars & status">
              <div className="flex items-center gap-3">
                <Avatar name="Eleanor Whitfield" size="lg" status="online" />
                <AvatarGroup people={[{ name: 'A B' }, { name: 'C D' }, { name: 'E F' }, { name: 'G H' }, { name: 'I J' }]} />
              </div>
              <div className="flex flex-col gap-2">
                <StatusDot status="success" label="Confirmed" />
                <StatusDot status="warning" label="Pending" pulse />
                <StatusDot status="error" label="Declined" />
              </div>
            </Block>
            <Block title="Progress & loading">
              <ProgressBar value={68} tone="brand" label="Search progress" showValue />
              <div className="flex items-center gap-3">
                <Spinner />
                <Tooltip content="Understated, premium motion">
                  <Badge variant="neutral">Hover me</Badge>
                </Tooltip>
              </div>
              <Skeleton lines={3} />
            </Block>
          </div>
        </Section>

        {/* Forms */}
        <Section eyebrow="Components" title="Form Controls">
          <div className="grid gap-5 lg:grid-cols-2">
            <Block title="Inputs">
              <Field label="Full name" hint="As it appears on official documents">
                <Input placeholder="Katherine Voss" />
              </Field>
              <Field label="Practice area">
                <Select
                  options={[
                    { value: 'fs', label: 'Financial Services' },
                    { value: 'ind', label: 'Industrial' },
                    { value: 'tech', label: 'Technology' },
                  ]}
                  placeholder="Select practice…"
                />
              </Field>
              <Field label="Email" error="Please enter a valid work email.">
                <Input defaultValue="not-an-email" />
              </Field>
              <Field label="Competencies">
                <Combobox options={skillOptions} value={combo} onChange={setCombo} placeholder="Search competencies…" />
              </Field>
            </Block>
            <Block title="Choice & range">
              <div className="flex flex-col gap-3">
                <Checkbox label="Include passive candidates" hint="Not actively looking" defaultChecked />
                <Checkbox label="Diverse slate only" />
              </div>
              <RadioGroup
                defaultValue="retained"
                options={[
                  { value: 'retained', label: 'Retained search' },
                  { value: 'project', label: 'Project-based', hint: 'Fixed-fee engagement' },
                ]}
              />
              <Switch label="Notify stakeholders on stage change" defaultChecked />
              <div>
                <p className="mb-2 text-body-sm font-medium text-fg">Compensation range</p>
                <Slider defaultValue={[40, 80]} showValue formatValue={(v) => `$${v}0K`} />
              </div>
              <SegmentedControl
                aria-label="View"
                value={seg}
                onChange={setSeg}
                options={[
                  { value: 'grid', label: 'Grid' },
                  { value: 'list', label: 'List' },
                  { value: 'board', label: 'Board' },
                ]}
              />
            </Block>
          </div>
        </Section>

        {/* Elevation + radius */}
        <Section eyebrow="Tokens" title="Elevation & Radius">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {([
              ['sm', 'shadow-sm'],
              ['md', 'shadow-md'],
              ['lg', 'shadow-lg'],
              ['xl', 'shadow-xl'],
            ] as const).map(([label, cls]) => (
              <div key={label} className={`grid h-24 place-items-center rounded-lg bg-surface ${cls}`}>
                <span className="text-caption text-fg-subtle">shadow-{label}</span>
              </div>
            ))}
          </div>
          <Divider className="my-2" label="Border radius" />
          <div className="flex flex-wrap gap-4">
            {([
              ['sm', 'rounded-sm'],
              ['md', 'rounded-md'],
              ['lg', 'rounded-lg'],
              ['xl', 'rounded-xl'],
              ['2xl', 'rounded-2xl'],
            ] as const).map(([label, cls]) => (
              <div key={label} className={`grid size-20 place-items-center border border-border-strong bg-surface-sunken ${cls}`}>
                <span className="text-caption text-fg-subtle">{label}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Modal
        open={modal}
        onOpenChange={setModal}
        title="Confirm action"
        description="This is the RRA modal with understated motion and a subtle scrim."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
            <Button onClick={() => setModal(false)}>Confirm</Button>
          </>
        }
      >
        <p className="text-body text-fg-muted">
          Modals, drawers, popovers and the command palette all share the same calm, premium motion
          system and accessible focus management via Radix primitives.
        </p>
      </Modal>
    </Page>
  );
}
