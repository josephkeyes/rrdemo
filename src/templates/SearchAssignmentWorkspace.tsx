import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { ColumnDef } from '@tanstack/react-table';
import { Mail, UserPlus, Building2, MapPin, Clock, Target, Send } from 'lucide-react';
import { Page, PageHeader, Section } from '@/components/layouts/AppShell';
import { WorkspaceGrid } from '@/components/layouts/Layouts';
import { Card, CardHeader } from '@/components/data-display/Card';
import { MetricCard } from '@/components/data-display/MetricCard';
import { DataTable } from '@/components/data-display/DataTable';
import { Heatmap } from '@/components/data-display/Heatmap';
import { PipelineBoard } from '@/components/workflows/PipelineBoard';
import { InterviewScheduler, type Interview } from '@/components/workflows/InterviewScheduler';
import { StakeholderReviewPanel, type StakeholderVote } from '@/components/workflows/Review';
import { SectionTabs, TabsContent } from '@/components/navigation/Tabs';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Avatar } from '@/components/foundations/Avatar';
import { Badge } from '@/components/foundations/Badge';
import { Button } from '@/components/foundations/Button';
import { StatusDot } from '@/components/foundations/StatusDot';
import { formatCompactCurrency } from '@/lib/format';
import { candidates, mandates } from '@/data/mock';
import type { Candidate, PipelineStage } from '@/types';

const interviews: Interview[] = [
  { id: 'i1', candidate: 'Katherine Voss', role: 'COO · Final panel', date: 'Mon 24', time: '10:00', duration: '90 min', mode: 'onsite', status: 'confirmed', panel: [{ name: 'Eleanor Whitfield' }, { name: 'Sofia Marchetti' }, { name: 'Client CEO' }] },
  { id: 'i2', candidate: 'Julian Okafor', role: 'EVP · Second round', date: 'Tue 25', time: '14:30', duration: '60 min', mode: 'video', status: 'tentative', panel: [{ name: 'Marcus Adeyemi' }, { name: 'David Chen' }] },
  { id: 'i3', candidate: 'Amara Singh', role: 'CPO · Assessment debrief', date: 'Wed 26', time: '11:00', duration: '45 min', mode: 'video', status: 'requested', panel: [{ name: 'Priya Raman' }] },
];

const votes: StakeholderVote[] = [
  { id: 'v1', name: 'Client CEO', role: 'Decision maker', vote: 'endorse', comment: 'Strong operational fit; impressed with transformation track record.' },
  { id: 'v2', name: 'Board Chair', role: 'Approver', vote: 'endorse' },
  { id: 'v3', name: 'CHRO', role: 'Stakeholder', vote: 'neutral', comment: 'Want to validate culture-add in the next session.' },
  { id: 'v4', name: 'Lead Investor', role: 'Observer', vote: 'pending' },
];

export function SearchAssignmentWorkspace() {
  const { id } = useParams();
  const mandate = mandates.find((m) => m.id === id) ?? mandates[0];
  const [pipeline, setPipeline] = useState<Candidate[]>(candidates);

  const columns = useMemo<ColumnDef<Candidate>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Candidate',
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <Avatar name={row.original.name} src={row.original.avatarUrl} size="sm" />
            <div>
              <p className="font-medium text-fg">{row.original.name}</p>
              <p className="text-caption text-fg-subtle">{row.original.title}</p>
            </div>
          </div>
        ),
      },
      { accessorKey: 'company', header: 'Company' },
      { accessorKey: 'location', header: 'Location' },
      {
        accessorKey: 'seniority',
        header: 'Seniority',
        cell: ({ getValue }) => <Badge variant="outline" size="sm">{String(getValue())}</Badge>,
      },
      {
        accessorKey: 'fitScore',
        header: 'Fit',
        cell: ({ getValue }) => <span className="font-medium tabular-nums">{String(getValue())}</span>,
      },
      {
        accessorKey: 'compensation',
        header: 'Comp',
        cell: ({ getValue }) => (
          <span className="tabular-nums text-fg-muted">{formatCompactCurrency(Number(getValue()))}</span>
        ),
      },
      {
        accessorKey: 'stage',
        header: 'Stage',
        cell: ({ getValue }) => (
          <span className="inline-flex items-center gap-1.5 capitalize text-fg-muted">
            <StatusDot status="brand" /> {String(getValue())}
          </span>
        ),
      },
    ],
    [],
  );

  const tabs = [
    { value: 'brief', label: 'Client Brief' },
    { value: 'market', label: 'Market Map' },
    { value: 'targets', label: 'Target List', count: candidates.length },
    { value: 'pipeline', label: 'Pipeline' },
    { value: 'interviews', label: 'Interviews', count: interviews.length },
    { value: 'shortlist', label: 'Shortlist' },
  ];

  return (
    <Page width="full" className="max-w-content">
      <PageHeader
        eyebrow={mandate.ref}
        title={mandate.role}
        description={`${mandate.client} · ${mandate.industry} · ${mandate.location}`}
        breadcrumbs={
          <Breadcrumbs items={[{ label: 'Searches', href: '#' }, { label: mandate.ref }]} />
        }
        actions={
          <>
            <Button variant="secondary" leadingIcon={<Send />}>
              Send update
            </Button>
            <Button leadingIcon={<UserPlus />}>Add candidate</Button>
          </>
        }
      />

      <div className="mt-8 flex flex-col gap-8">
        <WorkspaceGrid columns={4} gap="md">
          <MetricCard label="Pipeline" value={mandate.candidatesInPipeline} icon={<Target />} footnote="Active candidates" />
          <MetricCard label="Shortlisted" value={mandate.shortlisted} icon={<UserPlus />} footnote="Presented to client" />
          <MetricCard label="Days open" value={mandate.daysOpen} icon={<Clock />} footnote={`Target close ${mandate.targetCloseAt}`} />
          <MetricCard label="Est. fee" value={formatCompactCurrency(mandate.feeEstimate)} icon={<Building2 />} footnote="Retained" />
        </WorkspaceGrid>

        <SectionTabs items={tabs} defaultValue="targets">
          <TabsContent value="brief" className="pt-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
              <Card>
                <CardHeader eyebrow="Mandate" title="Position Specification" className="mb-4" />
                <div className="space-y-4 text-body text-fg-muted">
                  <p>
                    {mandate.client} seeks a {mandate.role} to lead its next phase of operational scale and
                    transformation. The successful candidate will own global execution, drive margin expansion,
                    and build a high-performing leadership bench.
                  </p>
                  <div>
                    <p className="mb-2 text-eyebrow text-accent">Key requirements</p>
                    <ul className="list-inside list-disc space-y-1">
                      <li>15+ years of senior operational leadership in {mandate.industry}.</li>
                      <li>Demonstrated P&L ownership at scale ($1B+).</li>
                      <li>Track record of transformation and integration.</li>
                      <li>Board-ready communication and stakeholder presence.</li>
                    </ul>
                  </div>
                </div>
              </Card>
              <StakeholderReviewPanel votes={votes} />
            </div>
          </TabsContent>

          <TabsContent value="market" className="pt-6">
            <Card>
              <CardHeader
                eyebrow="Market Intelligence"
                title="Talent Density Map"
                description="Concentration of qualified executives by region and seniority"
                className="mb-6"
              />
              <Heatmap
                rows={['North America', 'EMEA', 'APAC', 'LATAM']}
                columns={['Board', 'C-Suite', 'EVP', 'SVP', 'VP']}
                values={[
                  [72, 88, 64, 55, 40],
                  [58, 70, 52, 48, 38],
                  [44, 60, 46, 50, 42],
                  [22, 30, 26, 24, 20],
                ]}
              />
            </Card>
          </TabsContent>

          <TabsContent value="targets" className="pt-6">
            <DataTable
              data={candidates}
              columns={columns}
              storageKey="target-list"
              enableSelection
              renderSubRow={(c) => (
                <div className="text-body-sm text-fg-muted">
                  <p className="mb-1 font-medium text-fg">Why this candidate</p>
                  {c.summary}
                </div>
              )}
              bulkActions={(selected, clear) => (
                <>
                  <Button size="sm" variant="secondary" leadingIcon={<Mail />}>
                    Email {selected.length}
                  </Button>
                  <Button size="sm" variant="secondary" onClick={clear}>
                    Clear
                  </Button>
                </>
              )}
            />
          </TabsContent>

          <TabsContent value="pipeline" className="pt-6">
            <PipelineBoard
              candidates={pipeline}
              onMove={(candidateId, stage: PipelineStage) =>
                setPipeline((prev) => prev.map((c) => (c.id === candidateId ? { ...c, stage } : c)))
              }
            />
          </TabsContent>

          <TabsContent value="interviews" className="pt-6">
            <InterviewScheduler interviews={interviews} />
          </TabsContent>

          <TabsContent value="shortlist" className="pt-6">
            <Section eyebrow="Finalists" title="Client Shortlist">
              <DataTable
                data={candidates.filter((c) => ['shortlist', 'offer', 'interviewing'].includes(c.stage))}
                columns={columns}
                storageKey="shortlist"
                enablePagination={false}
              />
            </Section>
          </TabsContent>
        </SectionTabs>
      </div>
    </Page>
  );
}
