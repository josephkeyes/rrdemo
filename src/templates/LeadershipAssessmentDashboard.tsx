import { DashboardShell } from '@/components/layouts/DashboardShell';
import { WorkspaceGrid } from '@/components/layouts/Layouts';
import { Card, CardHeader } from '@/components/data-display/Card';
import { LeadershipRadar } from '@/components/data-display/Charts';
import { BenchmarkMatrix, Scorecard } from '@/components/data-display/Scorecard';
import { MetricCard } from '@/components/data-display/MetricCard';
import { InterviewFeedbackPanel, type InterviewFeedback } from '@/components/candidate/Panels';
import { ProgressBar } from '@/components/foundations/Progress';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Select } from '@/components/forms/Select';
import { Gauge, Brain, Users2, Target } from 'lucide-react';
import { competencyData, candidates } from '@/data/mock';

const psychometrics = [
  { label: 'Cognitive agility', score: 86, note: 'Top decile vs. executive norm group' },
  { label: 'Emotional intelligence', score: 78 },
  { label: 'Drive & ambition', score: 91 },
  { label: 'Risk orientation', score: 64, note: 'Balanced; slightly conservative' },
  { label: 'Adaptability', score: 82 },
];

const panelReviews: InterviewFeedback[] = [
  { id: 'p1', interviewer: 'Dr. Helena Brandt', role: 'Lead Psychologist', recommendation: 'advance', rating: 5, comment: 'Exceptional self-awareness and learning agility. Profile aligns with high-performing CEO archetype.', date: 'Jun 17, 2026' },
  { id: 'p2', interviewer: 'Marcus Adeyemi', role: 'Practice Partner', recommendation: 'advance', rating: 4, comment: 'Clear strategic orientation; recommend development focus on inclusive leadership.', date: 'Jun 15, 2026' },
];

const assessmentCriteria = [
  { label: 'Strategic Vision', score: 88, weight: 3 },
  { label: 'Execution', score: 92, weight: 3 },
  { label: 'People Leadership', score: 85, weight: 2 },
  { label: 'Influence', score: 79, weight: 2 },
];

export function LeadershipAssessmentDashboard() {
  const options = candidates.map((c) => ({ value: c.id, label: `${c.name} — ${c.title}` }));

  return (
    <DashboardShell
      eyebrow="Leadership Assessment"
      title="Assessment Dashboard"
      description="Competency benchmarking, psychometric insight, and panel review for executive candidates."
      breadcrumbs={<Breadcrumbs items={[{ label: 'Assessments' }]} />}
      actions={<Select className="w-72" options={options} defaultValue={candidates[0].id} />}
    >
      <WorkspaceGrid columns={4} gap="md">
        <MetricCard label="Overall fit index" value="87" icon={<Gauge />} delta={5} footnote="vs. role benchmark" />
        <MetricCard label="Cognitive percentile" value="92nd" icon={<Brain />} footnote="Executive norm group" />
        <MetricCard label="360° respondents" value="14" icon={<Users2 />} footnote="Peers, reports, board" />
        <MetricCard label="Derailment risk" value="Low" icon={<Target />} footnote="2 watch areas flagged" />
      </WorkspaceGrid>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader eyebrow="Competency Profile" title="Leadership Competencies" className="mb-2" />
          <LeadershipRadar data={competencyData} />
        </Card>
        <Card>
          <CardHeader eyebrow="Benchmarking" title="Peer Benchmark Matrix" className="mb-5" />
          <BenchmarkMatrix competencies={competencyData} />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card>
          <CardHeader eyebrow="Psychometrics" title="Psychometric Summary" className="mb-5" />
          <div className="flex flex-col gap-4">
            {psychometrics.map((p) => (
              <div key={p.label}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-body-sm font-medium text-fg">{p.label}</span>
                  <span className="text-body-sm font-semibold tabular-nums text-fg">{p.score}</span>
                </div>
                <ProgressBar value={p.score} tone={p.score >= 75 ? 'success' : 'brand'} size="sm" />
                {p.note && <p className="mt-1 text-caption text-fg-subtle">{p.note}</p>}
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader eyebrow="Scorecard" title="Assessment Scorecard" className="mb-5" />
          <Scorecard criteria={assessmentCriteria} />
        </Card>
      </div>

      <Card>
        <CardHeader eyebrow="Panel" title="Panel Reviews" className="mb-5" />
        <InterviewFeedbackPanel feedback={panelReviews} />
      </Card>
    </DashboardShell>
  );
}
