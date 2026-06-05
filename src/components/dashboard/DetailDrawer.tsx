import { memo, useEffect, useMemo, type ReactNode } from 'react'
import type { EmployeeRow } from '../../types/employee'
import { StatusBadge } from './StatusBadge'

export interface DetailDrawerProps {
  employee: EmployeeRow | null
  onClose: () => void
}

function initials(fullName: string) {
  const parts = fullName.trim().split(/\s+/)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const currency = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function Row({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="grid grid-cols-[112px_1fr] gap-2 px-4 py-3.5 text-sm">
      <span className="font-medium text-slate-400">{label}</span>
      <span className="min-w-0 font-medium text-slate-900">{children}</span>
    </div>
  )
}

export const DetailDrawer = memo(function DetailDrawer({
  employee,
  onClose,
}: DetailDrawerProps) {
  const open = employee !== null
  const badge = useMemo(
    () => (employee ? initials(employee.fullName) : ''),
    [employee],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-[420px] flex-col bg-white shadow-[-12px_0_40px_rgba(15,23,42,0.12)] transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-drawer-title"
        aria-hidden={!open}
      >
        {employee ? (
          <>
            <div className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-indigo-950 px-6 pb-8 pt-6 text-white">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl"
                aria-hidden
              />
              <div className="relative flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-lg font-semibold tracking-tight text-white ring-2 ring-white/20"
                    aria-hidden
                  >
                    {badge}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-white/60">
                      Employee
                    </p>
                    <h2
                      id="detail-drawer-title"
                      className="mt-1 truncate text-lg font-semibold leading-snug"
                    >
                      {employee.fullName}
                    </h2>
                    <p className="mt-1 truncate text-sm text-white/70">
                      {employee.position} · {employee.department}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/40">
                <Row label="ID">{employee.id}</Row>
                <Row label="Email">
                  <span className="break-all">{employee.email}</span>
                </Row>
                <Row label="Location">{employee.location}</Row>
                <Row label="Age">{employee.age}</Row>
                <Row label="Hire date">
                  {new Date(employee.hireDate).toLocaleDateString(undefined, {
                    dateStyle: 'long',
                  })}
                </Row>
                <Row label="Salary">{currency.format(employee.salary)}</Row>
                <Row label="Rating">
                  {employee.performanceRating.toFixed(1)} / 5
                </Row>
                <Row label="Projects">{employee.projectsCompleted}</Row>
                <Row label="Status">
                  <StatusBadge active={employee.isActive} />
                </Row>
                <Row label="Manager">
                  {employee.manager ?? (
                    <span className="text-slate-400">—</span>
                  )}
                </Row>
                <Row label="Skills">
                  <span className="text-slate-700">
                    {employee.skills.join(', ')}
                  </span>
                </Row>
              </div>
            </div>
          </>
        ) : null}
      </aside>
    </>
  )
})
