# DataTable — Enterprise Guide

`DataTable` is the workhorse of the system — a generic, typed grid built on **TanStack Table v8**
with an RRA-styled chrome. It powers target lists, shortlists, competitor-hiring tables, and more.

```tsx
import { DataTable } from '@/components/data-display';
import type { ColumnDef } from '@tanstack/react-table';
```

## Capabilities

| Feature | How |
| --- | --- |
| **Sorting** | Automatic on sortable columns (click the header). |
| **Global filter** | Built-in search box (`enableGlobalFilter`, default on). |
| **Row selection** | `enableSelection` adds a checkbox column + "select all". |
| **Bulk actions** | `bulkActions(selected, clear)` renders a contextual action bar. |
| **Column visibility** | "Columns" menu; persisted to `localStorage` via `storageKey` (saved views). |
| **Column resizing** | Drag the header's right edge (`columnResizeMode: 'onChange'`). |
| **Pagination** | `enablePagination` (default on); `pageSize` to configure. |
| **Row expansion** | Provide `renderSubRow` to enable expandable detail rows. |
| **CSV export** | "Export" button serializes the filtered rows from `accessorKey` columns. |
| **Density** | `density="comfortable" | "compact"`. |
| **Empty state** | Custom `emptyState` node. |
| **Extra toolbar** | `toolbar` slot beside the search box. |

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `data` | `TData[]` | — |
| `columns` | `ColumnDef<TData, any>[]` | — |
| `storageKey` | `string` | `'default'` |
| `enableSelection` | `boolean` | `false` |
| `enableGlobalFilter` | `boolean` | `true` |
| `enableColumnVisibility` | `boolean` | `true` |
| `enablePagination` | `boolean` | `true` |
| `pageSize` | `number` | `10` |
| `renderSubRow` | `(row: TData) => ReactNode` | — |
| `bulkActions` | `(selected: TData[], clear: () => void) => ReactNode` | — |
| `onRowClick` | `(row: TData) => void` | — |
| `toolbar` | `ReactNode` | — |
| `emptyState` | `ReactNode` | — |
| `density` | `'comfortable' \| 'compact'` | `'comfortable'` |

## Defining columns

Use the standard TanStack `ColumnDef`. `accessorKey` columns are sortable, filterable, and
exportable to CSV. Use `cell` for custom rendering and `enableSorting: false` / `enableHiding:
false` to opt out.

```tsx
const columns: ColumnDef<Candidate>[] = [
  {
    accessorKey: 'name',
    header: 'Candidate',
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={row.original.name} src={row.original.avatarUrl} size="sm" />
        <div>
          <p className="font-medium text-fg">{row.original.name}</p>
          <p className="text-caption text-fg-subtle">{row.original.title}</p>
        </div>
      </div>
    ),
  },
  { accessorKey: 'company', header: 'Company' },
  {
    accessorKey: 'fitScore',
    header: 'Fit',
    cell: ({ getValue }) => <span className="tabular-nums font-medium">{String(getValue())}</span>,
  },
  {
    accessorKey: 'compensation',
    header: 'Comp',
    cell: ({ getValue }) => formatCompactCurrency(Number(getValue())),
  },
];
```

## Full example — target list with selection, expansion, and bulk email

```tsx
<DataTable
  data={candidates}
  columns={columns}
  storageKey="target-list"
  enableSelection
  density="comfortable"
  renderSubRow={(c) => (
    <div className="text-body-sm text-fg-muted">
      <p className="mb-1 font-medium text-fg">Why this candidate</p>
      {c.summary}
    </div>
  )}
  bulkActions={(selected, clear) => (
    <>
      <Button size="sm" variant="secondary" leadingIcon={<Mail />}>Email {selected.length}</Button>
      <Button size="sm" variant="secondary" onClick={clear}>Clear</Button>
    </>
  )}
  onRowClick={(c) => navigate(`/candidates/${c.id}`)}
/>
```

## Saved views

Passing a stable `storageKey` persists the user's column-visibility choices under
`rra-table-<storageKey>-cols` in `localStorage`. Use a distinct key per logical table so views
don't collide (e.g. `"target-list"`, `"shortlist"`, `"competitor-hires"`).

## CSV export

The "Export" button writes a CSV of the **currently filtered** rows, using each `accessorKey`
column's `header` as the column name and its raw accessor value as the cell. Columns rendered
purely via `cell` (no `accessorKey`) are omitted from the export.

## Notes & extension points

- For **server-side** data (large datasets), wire `data` to your fetched page and disable the
  built-in pagination (`enablePagination={false}`), driving paging from your query state.
- For **grouping/pinning** beyond the defaults, the component is a thin wrapper — fork it and
  enable the corresponding TanStack row models (`getGroupedRowModel`, column pinning state).
- **Inline editing**: render an editable control in a column `cell` and commit changes to your
  data source on blur/enter.
