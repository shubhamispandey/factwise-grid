import { memo } from 'react'

export const StatusBadge = memo(function StatusBadge({
  active,
}: {
  active: boolean
}) {
  return (
    <span
      className={
        active
          ? 'inline-flex items-center rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/25'
          : 'inline-flex items-center rounded-md bg-slate-500/10 px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-400/25'
      }
    >
      {active ? 'Active' : 'Inactive'}
    </span>
  )
})
