import { cn } from '@/lib/cn';
import { Badge } from '../foundations/Badge';
import { Tooltip } from '../foundations/Tooltip';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  href?: string;
  onClick?: () => void;
}

export interface NavSection {
  label?: string;
  items: NavItem[];
}

export interface SideNavProps {
  sections: NavSection[];
  activeId: string;
  collapsed?: boolean;
  footer?: React.ReactNode;
  className?: string;
}

export function SideNav({ sections, activeId, collapsed, footer, className }: SideNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        'flex h-full flex-col gap-6 overflow-y-auto scrollbar-thin py-5 transition-[width] duration-base',
        collapsed ? 'w-[68px] px-2' : 'w-64 px-3',
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-6">
        {sections.map((section, si) => (
          <div key={si} className="flex flex-col gap-1">
            {section.label && !collapsed && (
              <p className="px-3 pb-1 text-eyebrow text-fg-subtle">{section.label}</p>
            )}
            {section.items.map((item) => {
              const active = item.id === activeId;
              const content = (
                <a
                  href={item.href ?? '#'}
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group relative flex items-center gap-3 rounded-md py-2 text-body-sm font-medium transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    collapsed ? 'justify-center px-2' : 'px-3',
                    active
                      ? 'bg-primary-50 text-primary-800'
                      : 'text-fg-muted hover:bg-surface-sunken hover:text-fg',
                  )}
                >
                  {active && (
                    <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-brand" aria-hidden />
                  )}
                  <span className="[&>svg]:size-[18px]">{item.icon}</span>
                  {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                  {!collapsed && item.badge != null && (
                    <Badge size="sm" variant={active ? 'brand' : 'neutral'}>
                      {item.badge}
                    </Badge>
                  )}
                </a>
              );
              return collapsed ? (
                <Tooltip key={item.id} content={item.label} side="right">
                  {content}
                </Tooltip>
              ) : (
                <div key={item.id}>{content}</div>
              );
            })}
          </div>
        ))}
      </div>
      {footer && <div className="mt-auto">{footer}</div>}
    </nav>
  );
}
