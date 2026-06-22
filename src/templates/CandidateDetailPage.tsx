import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MessageSquarePlus, Star, ArrowRight } from 'lucide-react';
import { Page } from '@/components/layouts/AppShell';
import { SplitView } from '@/components/layouts/Layouts';
import { Card, CardHeader } from '@/components/data-display/Card';
import { SectionTabs, TabsContent } from '@/components/navigation/Tabs';
import { CandidateCard } from '@/components/candidate/CandidateCard';
import { CandidateProfileHeader } from '@/components/candidate/CandidateProfile';
import {
  ExperienceTimeline,
  EducationBlock,
  AssessmentSummary,
  InterviewFeedbackPanel,
  CompensationHistory,
  LeadershipCompetencyChart,
  SuccessionReadinessPanel,
  type InterviewFeedback,
} from '@/components/candidate/Panels';
import { BenchmarkMatrix } from '@/components/data-display/Scorecard';
import { CandidateStageTracker } from '@/components/workflows/Stepper';
import { SearchInput } from '@/components/forms/SearchInput';
import { Button } from '@/components/foundations/Button';
import { Divider } from '@/components/foundations/Divider';
import { candidates, competencyData, compensationData } from '@/data/mock';
import type { PipelineStage } from '@/types';

const experience = [
  { id: 'e1', role: 'Chief Operating Officer', company: 'Meridian Industrial Group', period: '2020 — Present', current: true, description: 'Lead global operations across 14 plants; delivered $220M in productivity savings and a 9pt EBITDA margin expansion.' },
  { id: 'e2', role: 'EVP, Operations', company: 'Atlas Manufacturing', period: '2016 — 2020', description: 'Ran a $4B carve-out and post-merger integration spanning North America and EMEA.' },
  { id: 'e3', role: 'SVP, Supply Chain', company: 'Continental Goods', period: '2011 — 2016', description: 'Built an integrated S&OP capability and reduced working capital by 18%.' },
];

const education = [
  { id: 'ed1', institution: 'Harvard Business School', degree: 'MBA, General Management', year: '2008' },
  { id: 'ed2', institution: 'University of Michigan', degree: 'BSE, Industrial Engineering', year: '2002' },
];

const assessmentCriteria = [
  { label: 'Strategic Leadership', score: 88, weight: 3, note: 'Strong systems thinker with clear long-range orientation.' },
  { label: 'Operational Execution', score: 94, weight: 3 },
  { label: 'Stakeholder Influence', score: 79, weight: 2 },
  { label: 'Cultural Fit', score: 82, weight: 2 },
  { label: 'Change Leadership', score: 86, weight: 2 },
];

const feedback: InterviewFeedback[] = [
  { id: 'f1', interviewer: 'Eleanor Whitfield', role: 'Lead Consultant', recommendation: 'advance', rating: 5, comment: 'Exceptional operational depth and board-ready presence. Recommend advancing to client.', date: 'Jun 18, 2026' },
  { id: 'f2', interviewer: 'Sofia Marchetti', role: 'Industrial Practice', recommendation: 'advance', rating: 4, comment: 'Compelling transformation track record. Probe further on people leadership in next round.', date: 'Jun 16, 2026' },
  { id: 'f3', interviewer: 'David Chen', role: 'Assessment Lead', recommendation: 'hold', rating: 3, comment: 'Strong on execution; wants more evidence of digital/AI fluency for this mandate.', date: 'Jun 14, 2026' },
];

const tabs = [
  { value: 'overview', label: 'Overview' },
  { value: 'experience', label: 'Experience' },
  { value: 'assessment', label: 'Assessment' },
  { value: 'interviews', label: 'Interviews', count: feedback.length },
  { value: 'compensation', label: 'Compensation' },
  { value: 'succession', label: 'Succession' },
];

export function CandidateDetailPage() {
  const { id } = useParams();
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(id ?? candidates[0].id);
  const [stage, setStage] = useState<PipelineStage>(
    candidates.find((c) => c.id === (id ?? candidates[0].id))?.stage ?? 'screening',
  );

  const candidate = candidates.find((c) => c.id === selectedId) ?? candidates[0];
  const filtered = candidates.filter((c) =>
    `${c.name} ${c.company} ${c.title}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Page width="full" className="max-w-content">
      <SplitView
        leftWidth="sm"
        left={
          <Card padding="none" className="overflow-hidden">
            <div className="border-b border-border p-3">
              <SearchInput value={query} onChange={setQuery} placeholder="Filter candidates…" inputSize="sm" />
            </div>
            <div className="max-h-[calc(100vh-12rem)] overflow-y-auto scrollbar-thin">
              {filtered.map((c) => (
                <CandidateCard
                  key={c.id}
                  candidate={c}
                  compact
                  selected={c.id === selectedId}
                  onClick={() => {
                    setSelectedId(c.id);
                    setStage(c.stage);
                  }}
                />
              ))}
            </div>
          </Card>
        }
        right={
          <div className="flex flex-col gap-6">
            <Card>
              <CandidateProfileHeader
                candidate={candidate}
                actions={
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" leadingIcon={<MessageSquarePlus />}>
                      Add note
                    </Button>
                    <Button size="sm" trailingIcon={<ArrowRight />}>
                      Advance
                    </Button>
                  </div>
                }
              />
              <Divider className="my-5" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-eyebrow text-fg-subtle">Pipeline stage</span>
                <CandidateStageTracker currentStage={stage} onStageClick={setStage} />
              </div>
            </Card>

            <SectionTabs items={tabs} defaultValue="overview">
              <TabsContent value="overview" className="pt-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader eyebrow="Profile" title="Executive Summary" className="mb-3" />
                    <p className="text-body text-fg-muted">{candidate.summary}</p>
                  </Card>
                  <LeadershipCompetencyChart data={competencyData} />
                </div>
              </TabsContent>

              <TabsContent value="experience" className="pt-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
                  <Card>
                    <CardHeader eyebrow="Career" title="Experience Timeline" className="mb-5" />
                    <ExperienceTimeline entries={experience} />
                  </Card>
                  <Card>
                    <CardHeader eyebrow="Education" title="Education" className="mb-5" />
                    <EducationBlock entries={education} />
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="assessment" className="pt-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <AssessmentSummary criteria={assessmentCriteria} />
                  <div className="flex flex-col gap-6">
                    <LeadershipCompetencyChart data={competencyData} />
                    <BenchmarkMatrix competencies={competencyData} />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="interviews" className="pt-6">
                <InterviewFeedbackPanel feedback={feedback} />
              </TabsContent>

              <TabsContent value="compensation" className="pt-6">
                <CompensationHistory records={compensationData} />
              </TabsContent>

              <TabsContent value="succession" className="pt-6">
                <SuccessionReadinessPanel
                  readiness="ready-1-2"
                  potential={82}
                  riskOfLoss="medium"
                  notes="High-potential operator with clear CEO trajectory. Recommend a stretch P&L assignment and board exposure over the next 18 months."
                />
              </TabsContent>
            </SectionTabs>
          </div>
        }
      />
    </Page>
  );
}
