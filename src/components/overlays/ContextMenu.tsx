import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';

export interface ContextMenuOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  separatorBefore?: boolean;
  onSelect: () => void;
}

export interface ContextMenuProps {
  options: ContextMenuOption[];
  children: React.ReactNode;
  className?: string;
}

/** Right-click context menu with click-outside + Escape dismissal. */
export function ContextMenu({ options, children, className }: ContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pos) return;
    function onClose(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setPos(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setPos(null);
    }
    document.addEventListener('pointerdown', onClose);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onClose);
      document.removeEventListener('keydown', onKey);
    };
  }, [pos]);

  return (
    <>
      <div
        className={className}
        onContextMenu={(e) => {
          e.preventDefault();
          setPos({ x: e.clientX, y: e.clientY });
        }}
      >
        {children}
      </div>
      {pos &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{ top: pos.y, left: pos.x }}
            className="fixed z-[1300] min-w-[12rem] animate-slide-up-fade overflow-hidden rounded-lg border border-border bg-surface-raised p-1 shadow-lg"
          >
            {options.map((opt) => (
              <div key={opt.id}>
                {opt.separatorBefore && <div className="-mx-1 my-1 h-px bg-border" />}
                <button
                  role="menuitem"
                  disabled={opt.disabled}
                  onClick={() => {
                    opt.onSelect();
                    setPos(null);
                  }}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-body-sm transition-colors',
                    'hover:bg-surface-sunken disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4',
                    opt.destructive ? 'text-error' : 'text-fg',
                  )}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
