import { memo } from 'react'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export const SearchBar = memo(function SearchBar({
  value,
  onChange,
  disabled,
}: SearchBarProps) {
  return (
    <div className="relative w-full min-w-0 sm:max-w-md">
      <label htmlFor="dashboard-search" className="sr-only">
        Search table
      </label>
      <span
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        aria-hidden
      >
        <svg
          className="h-[18px] w-[18px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </span>
      <input
        id="dashboard-search"
        type="search"
        placeholder="Quick search…"
        autoComplete="off"
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200/90 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/15 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-55"
      />
    </div>
  )
})
