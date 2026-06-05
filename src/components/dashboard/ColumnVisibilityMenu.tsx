import { memo, useState } from 'react'
import type { GridApi } from 'ag-grid-community'
import type { EmployeeRow } from '../../types/employee'

export interface ColumnMeta {
  field: keyof EmployeeRow | string
  headerName: string
}

export interface ColumnVisibilityMenuProps {
  columns: ColumnMeta[]
  gridApi: GridApi<EmployeeRow> | null
}

export const ColumnVisibilityMenu = memo(function ColumnVisibilityMenu({
  columns,
  gridApi,
}: ColumnVisibilityMenuProps) {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState<Record<string, boolean>>({})

  const toggleMenu = () => {
    if (!open && gridApi) {
      const next: Record<string, boolean> = {}
      for (const c of columns) {
        const id = String(c.field)
        next[id] = gridApi.getColumn(id)?.isVisible() !== false
      }
      setVisible(next)
    }
    setOpen((o) => !o)
  }

  const setColumnShown = (field: string, shown: boolean) => {
    gridApi?.applyColumnState({
      state: [{ colId: field, hide: !shown }],
    })
    setVisible((v) => ({ ...v, [field]: shown }))
  }

  return (
    <div className="relative">
      <button
        type="button"
        disabled={!gridApi}
        onClick={toggleMenu}
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
      >
        <svg
          className="h-4 w-4 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 4.5v15m6-15v15M4.5 9h15m-15 6h15"
          />
        </svg>
        Columns
      </button>
      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-10 cursor-default bg-transparent"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-slate-200/90 bg-white py-2 shadow-xl ring-1 ring-slate-900/5">
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Visible
            </p>
            <ul className="max-h-64 overflow-y-auto px-1.5">
              {columns.map((c) => {
                const id = String(c.field)
                return (
                  <li key={id}>
                    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <input
                        type="checkbox"
                        className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/30"
                        checked={visible[id] ?? true}
                        onChange={(e) => setColumnShown(id, e.target.checked)}
                      />
                      {c.headerName}
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        </>
      ) : null}
    </div>
  )
})
