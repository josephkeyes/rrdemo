import { Fragment, useMemo, useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ExpandedState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from '@tanstack/react-table';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Columns3,
  Download,
  Settings2,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLocalStorage } from '@/hooks';
import { Button } from '../foundations/Button';
import { IconButton } from '../foundations/IconButton';
import { Checkbox } from '../forms/Choice';
import { SearchInput } from '../forms/SearchInput';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../overlays/Dropdown';

export interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  /** Stable key used to persist saved views (column visibility, sorting). */
  storageKey?: string;
  enableSelection?: boolean;
  enableGlobalFilter?: boolean;
  enableColumnVisibility?: boolean;
  enablePagination?: boolean;
  pageSize?: number;
  /** Render expanded sub-row content. Enables row expansion when provided. */
  renderSubRow?: (row: TData) => React.ReactNode;
  /** Bulk action toolbar rendered when rows are selected. */
  bulkActions?: (selected: TData[], clear: () => void) => React.ReactNode;
  onRowClick?: (row: TData) => void;
  toolbar?: React.ReactNode;
  emptyState?: React.ReactNode;
  className?: string;
  density?: 'comfortable' | 'compact';
}

const checkboxColumn = <TData,>(): ColumnDef<TData, any> => ({
  id: '__select',
  size: 44,
  enableSorting: false,
  enableHiding: false,
  header: ({ table }) => (
    <Checkbox
      aria-label="Select all rows"
      checked={
        table.getIsAllPageRowsSelected()
          ? true
          : table.getIsSomePageRowsSelected()
            ? 'indeterminate'
            : false
      }
      indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
      onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
    />
  ),
  cell: ({ row }) => (
    <Checkbox
      aria-label="Select row"
      checked={row.getIsSelected()}
      onCheckedChange={(v) => row.toggleSelected(!!v)}
      onClick={(e) => e.stopPropagation()}
    />
  ),
});

function toCsv<TData>(rows: TData[], columns: ColumnDef<TData, any>[]): string {
  const cols = columns.filter((c) => 'accessorKey' in c) as Array<
    ColumnDef<TData, any> & { accessorKey: string }
  >;
  const header = cols.map((c) => String(c.header ?? c.accessorKey)).join(',');
  const lines = rows.map((row) =>
    cols
      .map((c) => {
        const value = (row as Record<string, unknown>)[c.accessorKey];
        const str = value == null ? '' : String(value);
        return `"${str.replace(/"/g, '""')}"`;
      })
      .join(','),
  );
  return [header, ...lines].join('\n');
}

export function DataTable<TData>({
  data,
  columns,
  storageKey,
  enableSelection,
  enableGlobalFilter = true,
  enableColumnVisibility = true,
  enablePagination = true,
  pageSize = 10,
  renderSubRow,
  bulkActions,
  onRowClick,
  toolbar,
  emptyState,
  className,
  density = 'comfortable',
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [columnVisibility, setColumnVisibility] = useLocalStorage<VisibilityState>(
    `rra-table-${storageKey ?? 'default'}-cols`,
    {},
  );

  const finalColumns = useMemo(() => {
    const base = [...columns];
    if (enableSelection) base.unshift(checkboxColumn<TData>());
    return base;
  }, [columns, enableSelection]);

  const table = useReactTable({
    data,
    columns: finalColumns,
    state: { sorting, columnFilters, globalFilter, rowSelection, expanded, columnVisibility },
    enableRowSelection: enableSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setExpanded,
    onColumnVisibilityChange: setColumnVisibility,
    getRowCanExpand: () => Boolean(renderSubRow),
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
    initialState: { pagination: { pageSize } },
  });

  const selectedRows = table.getSelectedRowModel().rows.map((r) => r.original);
  const cellPad = density === 'compact' ? 'px-3 py-2' : 'px-4 py-3';

  function exportCsv() {
    const rows = table.getFilteredRowModel().rows.map((r) => r.original);
    const blob = new Blob([toCsv(rows, columns)], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${storageKey ?? 'export'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2">
          {enableGlobalFilter && (
            <SearchInput
              value={globalFilter}
              onChange={setGlobalFilter}
              placeholder="Search records…"
              inputSize="sm"
              className="max-w-xs"
            />
          )}
          {toolbar}
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" leadingIcon={<Download />} onClick={exportCsv}>
            Export
          </Button>
          {enableColumnVisibility && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="secondary" leadingIcon={<Columns3 />}>
                  Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-52">
                <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {table
                  .getAllLeafColumns()
                  .filter((c) => c.getCanHide())
                  .map((column) => (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      checked={column.getIsVisible()}
                      onCheckedChange={(v) => column.toggleVisibility(!!v)}
                      onSelect={(e) => e.preventDefault()}
                    >
                      <span className="capitalize">{column.id.replace(/__|_/g, ' ')}</span>
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Bulk actions bar */}
      {enableSelection && selectedRows.length > 0 && bulkActions && (
        <div className="flex items-center justify-between gap-3 rounded-md border border-brand/30 bg-primary-50 px-4 py-2.5">
          <p className="text-body-sm font-medium text-primary-800">
            {selectedRows.length} selected
          </p>
          <div className="flex items-center gap-2">
            {bulkActions(selectedRows, () => setRowSelection({}))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full border-collapse text-body-sm" style={{ minWidth: table.getTotalSize() }}>
            <thead className="border-b border-border bg-surface-sunken">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    const sorted = header.column.getIsSorted();
                    return (
                      <th
                        key={header.id}
                        style={{ width: header.getSize() }}
                        className={cn(
                          'relative text-left text-eyebrow font-semibold text-fg-subtle',
                          cellPad,
                        )}
                      >
                        {header.isPlaceholder ? null : canSort ? (
                          <button
                            onClick={header.column.getToggleSortingHandler()}
                            className="inline-flex items-center gap-1.5 hover:text-fg"
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {sorted === 'asc' ? (
                              <ArrowUp className="size-3.5" />
                            ) : sorted === 'desc' ? (
                              <ArrowDown className="size-3.5" />
                            ) : (
                              <ChevronsUpDown className="size-3.5 opacity-50" />
                            )}
                          </button>
                        ) : (
                          flexRender(header.column.columnDef.header, header.getContext())
                        )}
                        {header.column.getCanResize() && (
                          <span
                            onMouseDown={header.getResizeHandler()}
                            onTouchStart={header.getResizeHandler()}
                            className="absolute right-0 top-0 h-full w-1 cursor-col-resize touch-none select-none hover:bg-brand/40"
                          />
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={finalColumns.length} className="px-4 py-16 text-center">
                    {emptyState ?? (
                      <p className="text-body-sm text-fg-subtle">No records to display.</p>
                    )}
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <Fragment key={row.id}>
                    <tr
                      onClick={() => onRowClick?.(row.original)}
                      className={cn(
                        'border-b border-border transition-colors last:border-0',
                        (onRowClick || renderSubRow) && 'cursor-pointer hover:bg-surface-sunken/60',
                        row.getIsSelected() && 'bg-primary-50/60',
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          style={{ width: cell.column.getSize() }}
                          className={cn('align-middle text-fg', cellPad)}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                    {renderSubRow && row.getIsExpanded() && (
                      <tr className="bg-surface-sunken/40">
                        <td colSpan={row.getVisibleCells().length} className="px-4 py-4">
                          {renderSubRow(row.original)}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {enablePagination && table.getRowModel().rows.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-body-sm text-fg-muted">
          <p className="tabular-nums">
            Showing{' '}
            <span className="font-medium text-fg">
              {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}–
              {Math.min(
                (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                table.getFilteredRowModel().rows.length,
              )}
            </span>{' '}
            of {table.getFilteredRowModel().rows.length}
          </p>
          <div className="flex items-center gap-2">
            <IconButton
              label="Previous page"
              size="sm"
              variant="secondary"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              <ChevronLeft />
            </IconButton>
            <span className="px-1 tabular-nums">
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
            </span>
            <IconButton
              label="Next page"
              size="sm"
              variant="secondary"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              <ChevronRight />
            </IconButton>
          </div>
        </div>
      )}
    </div>
  );
}

export { Settings2 as TableSettingsIcon };
