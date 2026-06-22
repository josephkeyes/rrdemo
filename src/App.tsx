import { useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Gauge,
  LineChart,
  ExternalLink,
  Palette,
  Settings,
  LifeBuoy,
} from 'lucide-react';
import { AppShell } from '@/components/layouts';
import { TopNav } from '@/components/navigation/TopNav';
import { SideNav, type NavSection } from '@/components/navigation/SideNav';
import { CommandPalette, useCommandPalette } from '@/components/overlays/CommandPalette';
import { useTheme } from '@/hooks';
import { currentUser, candidates, mandates } from '@/data/mock';

import { ExecutiveSearchDashboard } from '@/templates/ExecutiveSearchDashboard';
import { CandidateDetailPage } from '@/templates/CandidateDetailPage';
import { SearchAssignmentWorkspace } from '@/templates/SearchAssignmentWorkspace';
import { LeadershipAssessmentDashboard } from '@/templates/LeadershipAssessmentDashboard';
import { ClientPortal } from '@/templates/ClientPortal';
import { TalentIntelligencePortal } from '@/templates/TalentIntelligencePortal';
import { DesignSystemShowcase } from '@/templates/DesignSystemShowcase';

const routes = [
  { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard />, section: 'Workspace' },
  { path: '/searches', label: 'Search Workspace', icon: <Briefcase />, section: 'Workspace', badge: mandates.filter((m) => m.status === 'active').length },
  { path: '/candidates', label: 'Candidates', icon: <Users />, section: 'Workspace', badge: candidates.length },
  { path: '/assessments', label: 'Assessments', icon: <Gauge />, section: 'Intelligence' },
  { path: '/intelligence', label: 'Talent Intelligence', icon: <LineChart />, section: 'Intelligence' },
  { path: '/client-portal', label: 'Client Portal', icon: <ExternalLink />, section: 'External' },
  { path: '/design-system', label: 'Design System', icon: <Palette />, section: 'Reference' },
];

export default function App() {
  const { theme, toggle } = useTheme();
  const { open, setOpen } = useCommandPalette();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const sections: NavSection[] = ['Workspace', 'Intelligence', 'External', 'Reference'].map((label) => ({
    label,
    items: routes
      .filter((r) => r.section === label)
      .map((r) => ({
        id: r.path,
        label: r.label,
        icon: r.icon,
        badge: r.badge,
        onClick: () => navigate(r.path),
      })),
  }));

  const activeId = '/' + (location.pathname.split('/')[1] || 'dashboard');

  const commandItems = [
    ...routes.map((r) => ({
      id: r.path,
      label: r.label,
      group: 'Navigate',
      icon: r.icon,
      onSelect: () => navigate(r.path),
    })),
    ...candidates.slice(0, 5).map((c) => ({
      id: c.id,
      label: c.name,
      group: 'Candidates',
      icon: <Users />,
      keywords: `${c.title} ${c.company}`,
      onSelect: () => navigate(`/candidates/${c.id}`),
    })),
  ];

  return (
    <AppShell
      topNav={
        <TopNav
          user={currentUser}
          theme={theme}
          onToggleTheme={toggle}
          notificationCount={3}
          onToggleSidebar={() => setCollapsed((c) => !c)}
          onOpenCommand={() => setOpen(true)}
        />
      }
      sideNav={
        <SideNav
          sections={sections}
          activeId={activeId}
          collapsed={collapsed}
          footer={
            <div className="flex flex-col gap-0.5 border-t border-border pt-3">
              <button className="flex items-center gap-3 rounded-md px-3 py-2 text-body-sm font-medium text-fg-muted hover:bg-surface-sunken hover:text-fg">
                <Settings className="size-[18px]" />
                {!collapsed && 'Settings'}
              </button>
              <button className="flex items-center gap-3 rounded-md px-3 py-2 text-body-sm font-medium text-fg-muted hover:bg-surface-sunken hover:text-fg">
                <LifeBuoy className="size-[18px]" />
                {!collapsed && 'Support'}
              </button>
            </div>
          }
        />
      }
    >
      <CommandPalette open={open} onOpenChange={setOpen} items={commandItems} />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<ExecutiveSearchDashboard />} />
        <Route path="/searches" element={<SearchAssignmentWorkspace />} />
        <Route path="/searches/:id" element={<SearchAssignmentWorkspace />} />
        <Route path="/candidates" element={<CandidateDetailPage />} />
        <Route path="/candidates/:id" element={<CandidateDetailPage />} />
        <Route path="/assessments" element={<LeadershipAssessmentDashboard />} />
        <Route path="/intelligence" element={<TalentIntelligencePortal />} />
        <Route path="/client-portal" element={<ClientPortal />} />
        <Route path="/design-system" element={<DesignSystemShowcase />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}
