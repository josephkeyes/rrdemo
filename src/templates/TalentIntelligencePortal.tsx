import type { ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import { TrendingUp, DollarSign, Building2, ArrowUpRight } from 'lucide-react';
import { DashboardShell } from '@/components/layouts/DashboardShell';
import { WorkspaceGrid } from '@/components/layouts/Layouts';
import { Card, CardHeader } from '@/components/data-display/Card';
import { MetricCard } from '@/components/data-display/MetricCard';
import { TrendChart, CompensationChart } from '@/components/data-display/Charts';
import { Heatmap } from '@/components/data-display/Heatmap';
import { DataTable } from '@/components/data-display/DataTable';
import { Badge } from '@/components/foundations/Badge';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { SegmentedControl } from '@/components/forms/Toggle';
import { compensationData } from '@/data/mock';
import { formatCompactCurrency } from '@/lib/format';
import { useState } from 'react';

const turnoverTrend = [
  { label: 'Q1 24', CEO: 12, CFO: 18, CHRO: 22 },
  { label: 'Q2 24', CEO: 14, CFO: 16, CHRO: 25 },
  { label: 'Q3 24', CEO: 11, CFO: 20, CHRO: 28 },
  { label: 'Q4 24', CEO: 16, CFO: 22, CHRO: 24 },
  { label: 'Q1 25', CEO: 19, CFO: 21, CHRO: 31 },
  { label: 'Q2 25', CEO: 17, CFO: 24, CHRO: 34 },
];

interface CompetitorHire {
  company: string;
  role: string;
  hiredFrom: string;
  level: string;
  quarter: string;
  diverse: boolean;
}

const competitorHires: CompetitorHire[] = [
  { company: 'Apex Capital', role: 'Chief Executive Officer', hiredFrom: 'Northwind', level: 'C-Suite', quarter: 'Q2 25', diverse: true },
  { company: 'Helios Energy', role: 'Chief Financial Officer', hiredFrom: 'Pacific Crest', level: 'C-Suite', quarter: 'Q2 25', diverse: false },
  { company: 'Vertex Software', role: 'Chief Technology Officer', hiredFrom: 'Lumen', level: 'C-Suite', quarter: 'Q1 25', diverse: true },
  { company: 'Sterling Brands', role: 'President, International', hiredFrom: 'Aurora', level: 'EVP', quarter: 'Q1 25', diverse: false },
  { company: 'Meridian', role: 'Chief Operating Officer', hiredFrom: 'Atlas', level: 'C-Suite', quarter: 'Q4 24', diverse: true },
];

export function TalentIntelligencePortal() {
  const [view, setView] = useState<'comp' | 'turnover'>('turnover');

  const columns = useMemo<ColumnDef<CompetitorHire>[]>(
    () => [
      { accessorKey: 'company', header: 'Company', cell: ({ getValue }) => <span className="font-medium text-fg">{String(getValue())}</span> },
      { accessorKey: 'role', header: 'Role' },
      { accessorKey: 'hiredFrom', header: 'Hired From' },
      { accessorKey: 'level', header: 'Level', cell: ({ getValue }) => <Badge variant="outline" size="sm">{String(getValue())}</Badge> },
      { accessorKey: 'quarter', header: 'Quarter' },
      {
        accessorKey: 'diverse',
        header: 'Diverse',
        cell: ({ getValue }) =>
          getValue() ? <Badge variant="accent" size="sm">Yes</Badge> : <span className="text-fg-subtle">—</span>,
      },
    ],
    [],
  );

  return (
    <DashboardShell
      eyebrow="Talent Intelligence"
      title="Market & Compensation Insights"
      description="Internal intelligence on leadership turnover, compensation benchmarks, and competitor hiring."
      breadcrumbs={<Breadcrumbs items={[{ label: 'Intelligence' }]} />}
    >
      <WorkspaceGrid columns={4} gap="md">
        <MetricCard label="CEO turnover index" value="17%" delta={3} invertDelta icon={<TrendingUp />} footnote="Trailing 12 months" />
        <MetricCard label="Median C-suite comp" value={formatCompactCurrency(2640000)} delta={9} icon={<DollarSign />} footnote="Large-cap, all sectors" />
        <MetricCard label="External hire rate" value="62%" delta={4} icon={<Building2 />} footnote="vs. internal promotion" />
        <MetricCard label="Diverse placements" value="44%" delta={7} icon={<ArrowUpRight />} footnote="Industry benchmark 31%" />
      </WorkspaceGrid>

      <Card>
        <CardHeader
          eyebrow="Trends"
          title="Leadership Turnover & Compensation"
          description="Quarterly index across CEO, CFO and CHRO roles"
          action={
            <SegmentedControl
              aria-label="Chart view"
              value={view}
              onChange={setView}
              options={[
                { value: 'turnover', label: 'Turnover' },
                { value: 'comp', label: 'Compensation' },
              ]}
            />
          }
          className="mb-6"
        />
        {view === 'turnover' ? (
          <TrendChart
            data={turnoverTrend}
            dataKeys={[
              { key: 'CEO', label: 'CEO' },
              { key: 'CFO', label: 'CFO' },
              { key: 'CHRO', label: 'CHRO' },
            ]}
          />
        ) : (
          <CompensationChart data={compensationData} />
        )}
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            eyebrow="Hiring Patterns"
            title="Competitor Hiring Heatmap"
            description="Senior appointments by sector and quarter"
            className="mb-6"
          />
          <Heatmap
            rows={['Financial Svc', 'Technology', 'Industrial', 'Healthcare', 'Energy']}
            columns={['Q3 24', 'Q4 24', 'Q1 25', 'Q2 25']}
            values={[
              [64, 72, 80, 68],
              [58, 66, 74, 82],
              [40, 48, 52, 60],
              [36, 44, 50, 56],
              [30, 38, 46, 54],
            ]}
          />
        </Card>
        <Card>
          <CardHeader eyebrow="Compensation" title="Benchmark by Component" className="mb-4" />
          <CompensationChart data={compensationData} />
        </Card>
      </div>

      <Card padding="sm">
        <CardHeader eyebrow="Movement" title="Recent Competitor Hires" className="mb-4 px-2 pt-2" />
        <DataTable data={competitorHires} columns={columns} storageKey="competitor-hires" enablePagination={false} />
      </Card>
    </DashboardShell>
  );
}
