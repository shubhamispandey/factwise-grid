import { memo } from 'react'

export const Header = memo(function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-4">
          <div
            className="hidden h-10 w-1 rounded-full bg-indigo-600 sm:block"
            aria-hidden
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600/90">
              FactWise
            </p>
            <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Dashboard
            </h1>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500">
              Client-side employee roster — search, filter, paginate, and export.
            </p>
          </div>
        </div>
        <div className="shrink-0 rounded-full border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
          AG Grid · Community
        </div>
      </div>
    </header>
  )
})
