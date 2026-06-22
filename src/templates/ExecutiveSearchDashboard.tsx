import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Users,
  Trophy,
  Scale,
  Plus,
  Download,
  Clock,
} from 'lucide-react';
import { DashboardShell } from '@/components/layouts/DashboardShell';
import { Section } from '@/components/layouts/AppShell';
import { WorkspaceGrid } from '@/components/layouts/Layouts';
import { MetricCard } from '@/components/data-display/MetricCard';
import { Card, CardHeader } from '@/components/data-display/Card';
import { PipelineFunnel } from '@/components/data-display/PipelineFunnel';
import { ActivityFeed } from '@/components/data-display/ActivityFeed';
import { Sparkline } from '@/components/data-display/Charts';
import { SearchAssignmentCard } from '@/components/data-display/DomainCards';
import { ProgressBar } from '@/components/foundations/Progress';
import { Button } from '@/components/foundations/Button';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { activities, funnelStages, mandates } from '@/data/mock';

const spark = (vals: number[]) => vals.map((value) => ({ value }));

export function ExecutiveSearchDashboard() {
  const navigate = useNavigate();
  const activeMandates = mandates.filter((m) => m.status === 'active' || m.status === 'kickoff');

  return (
    <DashboardShell
      eyebrow="Executive Search"
      title="Practice Dashboard"
      description="Firmwide view of open mandates, candidate flow, and placement performance."
      breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Dashboard' }]} />}
      actions={
        <>
          <Button variant="secondary" leadingIcon={<Download />}>
            Export
          </Button>
          <Button leadingIcon={<Plus />}>New mandate</Button>
        </>
      }
    >
      {/* Top metrics */}
      <WorkspaceGrid columns={4} gap="md">
        <MetricCard
          label="Open mandates"
          value="14"
          delta={8}
          icon={<Briefcase />}
          chart={<Sparkline data={spark([8, 9, 11, 10, 12, 13, 14])} />}
          footnote="Across 9 industry practices"
        />
        <MetricCard
          label="Active candidates"
          value="312"
          delta={12}
          icon={<Users />}
          chart={<Sparkline data={spark([240, 255, 270, 268, 290, 305, 312])} />}
          footnote="In live pipelines"
        />
        <MetricCard
          label="Placements YTD"
          value="47"
          delta={-4}
          icon={<Trophy />}
          chart={<Sparkline data={spark([6, 9, 7, 8, 9, 4, 4])} tone="error" />}
          footnote="vs. 49 prior year period"
        />
        <MetricCard
          label="Diverse slate ratio"
          value="58%"
          delta={6}
          icon={<Scale />}
          chart={<Sparkline data={spark([48, 50, 52, 51, 55, 56, 58])} tone="success" />}
          footnote="Shortlisted candidates"
        />
      </WorkspaceGrid>

      {/* Funnel + activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader
            eyebrow="Pipeline"
            title="Candidate Funnel"
            description="Conversion across all active searches this quarter"
            className="mb-5"
          />
          <PipelineFunnel stages={funnelStages} />
        </Card>
        <Card>
          <CardHeader eyebrow="Activity" title="Stakeholder Updates" className="mb-5" />
          <ActivityFeed items={activities} />
        </Card>
      </div>

      {/* Active searches */}
      <Section
        eyebrow="In progress"
        title="Active Searches"
        actions={
          <Button variant="tertiary" size="sm" onClick={() => navigate('/searches')}>
            View all
          </Button>
        }
      >
        <WorkspaceGrid columns={3} gap="md">
          {activeMandates.map((m) => (
            <SearchAssignmentCard key={m.id} mandate={m} onClick={() => navigate('/searches/' + m.id)} />
          ))}
        </WorkspaceGrid>
      </Section>

      {/* Diversity + placement performance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader eyebrow="DE&I" title="Diversity Metrics" className="mb-5" />
          <div className="flex flex-col gap-4">
            <ProgressBar label="Gender diversity on shortlists" value={58} tone="brand" showValue />
            <ProgressBar label="Ethnic diversity on shortlists" value={41} tone="accent" showValue />
            <ProgressBar label="First-time placements (diverse)" value={47} tone="success" showValue />
            <ProgressBar label="Diverse finalists presented" value={63} tone="brand" showValue />
          </div>
        </Card>
        <Card>
          <CardHeader
            eyebrow="Performance"
            title="Time to Shortlist"
            description="Median days from kickoff to client shortlist"
            className="mb-5"
            action={
              <span className="inline-flex items-center gap-1.5 text-body-sm text-fg-muted">
                <Clock className="size-4" /> 32d median
              </span>
            }
          />
          <div className="flex flex-col gap-4">
            {[
              { practice: 'Financial Services', days: 28, max: 60 },
              { practice: 'Industrial', days: 35, max: 60 },
              { practice: 'Technology', days: 41, max: 60 },
              { practice: 'Healthcare', days: 30, max: 60 },
              { practice: 'Consumer', days: 38, max: 60 },
            ].map((row) => (
              <div key={row.practice} className="flex items-center gap-3">
                <span className="w-40 shrink-0 text-body-sm text-fg-muted">{row.practice}</span>
                <ProgressBar value={row.days} max={row.max} tone="brand" size="sm" className="flex-1" />
                <span className="w-12 shrink-0 text-right text-body-sm font-medium tabular-nums text-fg">
                  {row.days}d
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
