/** Domain types for the executive search platform. */

export type Status = 'success' | 'warning' | 'error' | 'info' | 'neutral';

export type PipelineStage =
  | 'identified'
  | 'contacted'
  | 'screening'
  | 'interviewing'
  | 'assessment'
  | 'shortlist'
  | 'offer'
  | 'placed'
  | 'passed';

export const PIPELINE_STAGES: { id: PipelineStage; label: string }[] = [
  { id: 'identified', label: 'Identified' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'screening', label: 'Screening' },
  { id: 'interviewing', label: 'Interviewing' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'shortlist', label: 'Shortlist' },
  { id: 'offer', label: 'Offer' },
  { id: 'placed', label: 'Placed' },
];

export type MandateStatus = 'active' | 'on-hold' | 'closed' | 'kickoff';
export type Seniority = 'Board' | 'C-Suite' | 'EVP' | 'SVP' | 'VP' | 'Director';

export interface Consultant {
  id: string;
  name: string;
  title: string;
  office: string;
  avatarUrl?: string;
}

export interface Candidate {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  seniority: Seniority;
  stage: PipelineStage;
  fitScore: number; // 0-100
  avatarUrl?: string;
  tenureYears: number;
  compensation: number;
  email: string;
  phone: string;
  tags: string[];
  diverse?: boolean;
  lastActivity: string; // ISO date
  summary: string;
}

export interface SearchMandate {
  id: string;
  ref: string;
  role: string;
  client: string;
  industry: string;
  location: string;
  status: MandateStatus;
  seniority: Seniority;
  leadConsultant: Consultant;
  candidatesInPipeline: number;
  shortlisted: number;
  daysOpen: number;
  progress: number; // 0-100
  feeEstimate: number;
  startedAt: string;
  targetCloseAt: string;
}

export interface ActivityItem {
  id: string;
  type: 'note' | 'interview' | 'stage-change' | 'email' | 'document' | 'assessment';
  actor: string;
  summary: string;
  timestamp: string;
  meta?: string;
}

export interface CompetencyScore {
  competency: string;
  score: number; // 0-100
  benchmark: number; // peer benchmark 0-100
}

export interface CompensationRecord {
  year: number;
  base: number;
  bonus: number;
  equity: number;
}
