import { memo, useMemo } from 'react'
import { AgGridReact } from 'ag-grid-react'
import type {
  ColDef,
  GridReadyEvent,
  ICellRendererParams,
  RowClickedEvent,
} from 'ag-grid-community'
import type { EmployeeRow } from '../../types/employee'
import { StatusBadge } from './StatusBadge'

const currency = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export interface DataGridProps {
  rowData: EmployeeRow[]
  quickFilterText: string
  loading: boolean
  onRowOpen: (row: EmployeeRow) => void
  onGridReady: (event: GridReadyEvent<EmployeeRow>) => void
}

function ActiveCellRenderer(
  params: ICellRendererParams<EmployeeRow, boolean>,
) {
  if (params.value === undefined || params.value === null) return null
  return <StatusBadge active={Boolean(params.value)} />
}

const overlayNoRowsTemplate = `<div class="ag-custom-empty">
  <p class="ag-custom-empty-title">No matching rows</p>
  <p class="ag-custom-empty-sub">Clear filters or change your search.</p>
</div>`

export const DataGrid = memo(function DataGrid({
  rowData,
  quickFilterText,
  loading,
  onRowOpen,
  onGridReady,
}: DataGridProps) {
  const defaultColDef = useMemo<ColDef<EmployeeRow>>(
    () => ({
      sortable: true,
      filter: 'agTextColumnFilter',
      floatingFilter: true,
      resizable: true,
    }),
    [],
  )

  const columnDefs = useMemo<ColDef<EmployeeRow>[]>(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 80,
        maxWidth: 96,
        filter: 'agNumberColumnFilter',
        pinned: 'left',
      },
      {
        field: 'fullName',
        headerName: 'Name',
        flex: 1,
        minWidth: 150,
      },
      {
        field: 'email',
        headerName: 'Email',
        flex: 1.1,
        minWidth: 200,
      },
      {
        field: 'department',
        headerName: 'Department',
        width: 140,
        filter: 'agSetColumnFilter',
      },
      {
        field: 'position',
        headerName: 'Position',
        flex: 1,
        minWidth: 140,
      },
      {
        field: 'salary',
        headerName: 'Salary',
        width: 120,
        filter: 'agNumberColumnFilter',
        valueFormatter: (p) =>
          p.value != null ? currency.format(Number(p.value)) : '',
      },
      {
        field: 'hireDate',
        headerName: 'Hire date',
        width: 128,
        valueFormatter: (p) =>
          p.value
            ? new Date(p.value as string).toLocaleDateString(undefined, {
                dateStyle: 'medium',
              })
            : '',
      },
      {
        field: 'location',
        headerName: 'Location',
        width: 130,
      },
      {
        field: 'age',
        headerName: 'Age',
        width: 88,
        filter: 'agNumberColumnFilter',
      },
      {
        field: 'performanceRating',
        headerName: 'Rating',
        width: 100,
        filter: 'agNumberColumnFilter',
        valueFormatter: (p) =>
          p.value != null ? Number(p.value).toFixed(1) : '',
      },
      {
        field: 'projectsCompleted',
        headerName: 'Projects',
        width: 110,
        filter: 'agNumberColumnFilter',
      },
      {
        field: 'isActive',
        headerName: 'Status',
        width: 110,
        cellRenderer: ActiveCellRenderer,
        filter: 'agSetColumnFilter',
      },
      {
        field: 'skillsText',
        headerName: 'Skills',
        flex: 1.2,
        minWidth: 200,
      },
      {
        field: 'manager',
        headerName: 'Manager',
        flex: 1,
        minWidth: 140,
        valueFormatter: (p) => (p.value == null ? '—' : String(p.value)),
      },
    ],
    [],
  )

  const onRowClicked = (e: RowClickedEvent<EmployeeRow>) => {
    if (e.data) onRowOpen(e.data)
  }

  return (
    <div className="dashboard-grid ag-theme-quartz w-full min-h-[220px] overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.07)]">
      <AgGridReact<EmployeeRow>
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        quickFilterText={quickFilterText}
        loading={loading}
        domLayout="autoHeight"
        pagination
        paginationPageSize={5}
        paginationPageSizeSelector={false}
        rowSelection={{
          mode: 'multiRow',
          checkboxes: true,
          headerCheckbox: true,
          enableClickSelection: false,
        }}
        getRowId={(p) => String(p.data.id)}
        animateRows
        onGridReady={onGridReady}
        onRowClicked={onRowClicked}
        overlayNoRowsTemplate={overlayNoRowsTemplate}
        suppressCellFocus
      />
    </div>
  )
})
