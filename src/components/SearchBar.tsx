import type { ChangeEvent } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  isFetching: boolean
}

export function SearchBar({ value, onChange, isFetching }: SearchBarProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }

  return (
    <div className="relative w-full max-w-2xl">
      <label htmlFor="photo-search" className="sr-only">
        Search photos
      </label>
      <input
        id="photo-search"
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Search photos by keyword..."
        autoComplete="off"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
      {isFetching && (
        <span
          aria-hidden="true"
          className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-500"
        />
      )}
    </div>
  )
}
