import { CheckCircle2, Circle, Clock, FileText, CalendarDays, Download } from 'lucide-react';
import { Page, PageHeader, Section } from '@/components/layouts/AppShell';
import { WorkspaceGrid } from '@/components/layouts/Layouts';
import { Card, CardHeader } from '@/components/data-display/Card';
import { Timeline } from '@/components/data-display/Timeline';
import { CandidateCard } from '@/components/candidate/CandidateCard';
import { InterviewScheduler, type Interview } from '@/components/workflows/InterviewScheduler';
import { Stepper } from '@/components/workflows/Stepper';
import { ProgressBar } from '@/components/foundations/Progress';
import { Badge } from '@/components/foundations/Badge';
import { Button } from '@/components/foundations/Button';
import { candidates, mandates } from '@/data/mock';

const phases = [
  { id: 'kickoff', label: 'Kickoff & Brief', description: 'Completed May 14' },
  { id: 'mapping', label: 'Market Mapping', description: 'Completed May 28' },
  { id: 'outreach', label: 'Outreach', description: 'Completed Jun 9' },
  { id: 'shortlist', label: 'Shortlist', description: 'In progress' },
  { id: 'interviews', label: 'Client Interviews', description: 'Upcoming' },
  { id: 'offer', label: 'Offer & Close', description: 'Upcoming' },
];

const milestoneTimeline = [
  { id: 't1', title: 'Four finalists presented', subtitle: 'Diverse slate of operational leaders', meta: 'Jun 18', tone: 'success' as const, icon: <CheckCircle2 className="size-4" /> },
  { id: 't2', title: 'Assessment debriefs completed', subtitle: 'Leadership assessments for top 3', meta: 'Jun 15', tone: 'success' as const, icon: <CheckCircle2 className="size-4" /> },
  { id: 't3', title: 'Longlist of 12 reviewed', subtitle: 'Calibration call with search committee', meta: 'Jun 6', tone: 'brand' as const, icon: <Circle className="size-4" /> },
  { id: 't4', title: 'Search launched', subtitle: 'Position specification approved', meta: 'May 14', tone: 'neutral' as const, icon: <Circle className="size-4" /> },
];

const interviews: Interview[] = [
  { id: 'i1', candidate: 'Katherine Voss', role: 'Final panel · On-site', date: 'Mon 24', time: '10:00', duration: '90 min', mode: 'onsite', status: 'confirmed', panel: [{ name: 'Board Chair' }, { name: 'CEO' }] },
  { id: 'i2', candidate: 'Grace Yamamoto', role: 'Second round · Video', date: 'Thu 27', time: '15:00', duration: '60 min', mode: 'video', status: 'confirmed', panel: [{ name: 'CFO' }, { name: 'CEO' }] },
];

export function ClientPortal() {
  const mandate = mandates[0];
  const shortlisted = candidates.filter((c) => ['shortlist', 'offer'].includes(c.stage));

  return (
    <Page width="full" className="max-w-content">
      <div className="mb-6 flex items-center gap-2">
        <Badge variant="accent" size="sm">
          Client View
        </Badge>
        <span className="text-caption text-fg-subtle">Confidential · Prepared for {mandate.client}</span>
      </div>

      <PageHeader
        eyebrow={mandate.ref}
        title={`${mandate.role} Search`}
        description={`A confidential progress portal for your retained search with Russell Reynolds Associates.`}
        actions={
          <Button variant="secondary" leadingIcon={<Download />}>
            Download status report
          </Button>
        }
      />

      <div className="mt-8 flex flex-col gap-8">
        <Card>
          <CardHeader
            eyebrow="Progress"
            title="Search Progress"
            action={
              <span className="inline-flex items-center gap-1.5 text-body-sm text-fg-muted">
                <Clock className="size-4" /> {mandate.daysOpen} days · {mandate.progress}% complete
              </span>
            }
            className="mb-6"
          />
          <ProgressBar value={mandate.progress} tone="brand" className="mb-8" />
          <Stepper steps={phases} currentStep={3} />
        </Card>

        <Section eyebrow="Candidates" title="Shortlisted Candidates" description="Finalists presented for your consideration">
          <WorkspaceGrid columns={3} gap="md">
            {shortlisted.map((c) => (
              <CandidateCard key={c.id} candidate={c} />
            ))}
          </WorkspaceGrid>
        </Section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Card>
            <CardHeader eyebrow="Milestones" title="Status Timeline" className="mb-5" />
            <Timeline items={milestoneTimeline} />
          </Card>
          <Card>
            <CardHeader
              eyebrow="Schedule"
              title="Your Interviews"
              action={
                <span className="inline-flex items-center gap-1.5 text-body-sm text-fg-muted">
                  <CalendarDays className="size-4" /> 2 confirmed
                </span>
              }
              className="mb-5"
            />
            <InterviewScheduler interviews={interviews} slots={['09:00', '11:30', '14:00']} />
          </Card>
        </div>

        <Card variant="inverse">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 size-5 text-fg-on-inverse-muted" />
              <div>
                <p className="font-serif text-h4 font-medium text-fg-on-inverse">Have questions about your search?</p>
                <p className="text-body-sm text-fg-on-inverse-muted">
                  Your lead consultant {mandate.leadConsultant.name} is available for a confidential discussion.
                </p>
              </div>
            </div>
            <Button variant="accent-outline" className="border-white/30 text-white hover:bg-white/10">
              Contact your consultant
            </Button>
          </div>
        </Card>
      </div>
    </Page>
  );
}
