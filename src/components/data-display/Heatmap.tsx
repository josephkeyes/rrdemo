import { cn } from '@/lib/cn';
import { Tooltip } from '../foundations/Tooltip';

export interface HeatmapProps {
  rows: string[];
  columns: string[];
  /** values[rowIndex][colIndex] = 0..100 */
  values: number[][];
  className?: string;
  formatValue?: (v: number) => string;
}

function intensityStyle(v: number): React.CSSProperties {
  // Interpolate from neutral surface to deep navy as intensity rises.
  const alpha = 0.08 + (v / 100) * 0.85;
  return { backgroundColor: `rgba(23, 52, 90, ${alpha})` };
}

/** Density heatmap — e.g. hiring activity by region × quarter. */
export function Heatmap({ rows, columns, values, className, formatValue = (v) => `${v}` }: HeatmapProps) {
  return (
    <div className={cn('overflow-x-auto scrollbar-thin', className)}>
      <table className="border-separate border-spacing-1">
        <thead>
          <tr>
            <th className="w-28" />
            {columns.map((col) => (
              <th key={col} className="px-1 pb-1 text-caption font-medium text-fg-subtle">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row}>
              <td className="pr-2 text-right text-body-sm text-fg-muted">{row}</td>
              {columns.map((col, c) => {
                const v = values[r]?.[c] ?? 0;
                return (
                  <td key={col}>
                    <Tooltip content={`${row} · ${col}: ${formatValue(v)}`}>
                      <div
                        tabIndex={0}
                        style={intensityStyle(v)}
                        className="grid size-10 place-items-center rounded-md text-caption font-medium tabular-nums transition-transform hover:scale-[1.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className={v > 55 ? 'text-white' : 'text-fg-muted'}>{formatValue(v)}</span>
                      </div>
                    </Tooltip>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
