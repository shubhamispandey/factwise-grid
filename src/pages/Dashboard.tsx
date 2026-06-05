import { useCallback, useEffect, useMemo, useState } from 'react'
import type { GridApi, GridReadyEvent } from 'ag-grid-community'
import { EMPLOYEE_COUNT, getEmployeeRows } from '../data/employees'
import type { EmployeeRow } from '../types/employee'
import {
  ColumnVisibilityMenu,
  DataGrid,
  DetailDrawer,
  Header,
  SearchBar,
  type ColumnMeta,
} from '../components/dashboard'

const GRID_COLUMNS: ColumnMeta[] = [
  { field: 'id', headerName: 'ID' },
  { field: 'fullName', headerName: 'Name' },
  { field: 'email', headerName: 'Email' },
  { field: 'department', headerName: 'Department' },
  { field: 'position', headerName: 'Position' },
  { field: 'salary', headerName: 'Salary' },
  { field: 'hireDate', headerName: 'Hire date' },
  { field: 'location', headerName: 'Location' },
  { field: 'age', headerName: 'Age' },
  { field: 'performanceRating', headerName: 'Rating' },
  { field: 'projectsCompleted', headerName: 'Projects' },
  { field: 'isActive', headerName: 'Status' },
  { field: 'skillsText', headerName: 'Skills' },
  { field: 'manager', headerName: 'Manager' },
]

export default function Dashboard() {
  const [quickFilter, setQuickFilter] = useState('')
  const [rowData, setRowData] = useState<EmployeeRow[]>([])
  const [loading, setLoading] = useState(true)
  const [gridApi, setGridApi] = useState<GridApi<EmployeeRow> | null>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeRow | null>(
    null,
  )

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setRowData(getEmployeeRows())
      setLoading(false)
    }, 900)
    return () => window.clearTimeout(timer)
  }, [])

  const onGridReady = useCallback((e: GridReadyEvent<EmployeeRow>) => {
    setGridApi(e.api)
  }, [])

  const onRowOpen = useCallback((row: EmployeeRow) => {
    setSelectedEmployee(row)
  }, [])

  const closeDrawer = useCallback(() => setSelectedEmployee(null), [])

  const exportCsv = useCallback(() => {
    gridApi?.exportDataAsCsv({
      fileName: `employees-export-${new Date().toISOString().slice(0, 10)}.csv`,
    })
  }, [gridApi])

  const showEmptyPlaceholder = !loading && rowData.length === 0

  const toolbarRight = useMemo(
    () => (
      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:gap-2.5">
        <ColumnVisibilityMenu columns={GRID_COLUMNS} gridApi={gridApi} />
        <button
          type="button"
          onClick={exportCsv}
          disabled={!gridApi || loading}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          <svg
            className="h-4 w-4 opacity-90"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Export CSV
        </button>
      </div>
    ),
    [exportCsv, gridApi, loading],
  )

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 antialiased">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_40px_rgba(15,23,42,0.06)] sm:p-6 md:p-8">
          <div className="mb-5 flex flex-col gap-4 border-b border-slate-100 pb-5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pb-6">
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-slate-900">
                Employee directory
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                {EMPLOYEE_COUNT} records from data.json · page size 5 · click a
                row for details
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <SearchBar
                value={quickFilter}
                onChange={setQuickFilter}
                disabled={loading}
              />
              {toolbarRight}
            </div>
          </div>

          {showEmptyPlaceholder ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-16 text-center">
              <div className="rounded-2xl bg-white p-4 text-slate-300 shadow-sm ring-1 ring-slate-100">
                <svg
                  className="h-11 w-11"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 13V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6m16 0v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4m16 0h-2.586a1 1 0 0 0-.707.293l-2.414 2.414a1 1 0 0 1-.707.293h-2.172a1 1 0 0 1-.707-.293L9.293 13.293A1 1 0 0 0 8.586 13H6"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-semibold text-slate-800">
                No data to display
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                Load failed or the dataset is empty. Check{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  src/data/data.json
                </code>{' '}
                and refresh.
              </p>
            </div>
          ) : (
            <DataGrid
              rowData={rowData}
              quickFilterText={quickFilter}
              loading={loading}
              onRowOpen={onRowOpen}
              onGridReady={onGridReady}
            />
          )}
        </div>
      </main>

      <DetailDrawer employee={selectedEmployee} onClose={closeDrawer} />
    </div>
  )
}
