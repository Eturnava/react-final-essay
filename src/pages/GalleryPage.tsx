import { useState } from 'react'
import { SearchBar } from '@/components/SearchBar'
import { PhotoGrid } from '@/components/PhotoGrid'
import { Pagination } from '@/components/Pagination'
import { PhotoModal } from '@/components/PhotoModal'
import { usePhotoGallery } from '@/hooks/usePhotoGallery'
import { PHOTOS_PER_PAGE } from '@/api/config'

export function GalleryPage() {
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null)

  const {
    searchInput,
    debouncedQuery,
    page,
    photos,
    totalPages,
    total,
    isLoading,
    isFetching,
    isError,
    handleSearchChange,
    handlePageChange,
  } = usePhotoGallery()

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
              Unsplash Gallery
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Discover beautiful photography
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              Browse curated photos, search instantly as you type, and explore full-resolution
              details in a modal.
            </p>
          </div>

          <SearchBar
            value={searchInput}
            onChange={handleSearchChange}
            isFetching={isFetching && !isLoading}
          />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          <p>
            {debouncedQuery ? (
              <>
                Showing page {page} of {totalPages} for <strong>{debouncedQuery}</strong>
              </>
            ) : (
              <>Showing page {page} of {totalPages}</>
            )}
          </p>
          <p>
            {total > 0 ? `${total.toLocaleString()} results` : `${PHOTOS_PER_PAGE} photos per page`}
          </p>
        </div>

        {isLoading && (
          <div className="flex min-h-64 items-center justify-center">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-500" />
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-8 text-center">
            <p className="text-lg font-medium text-red-800">Failed to load photos.</p>
            <p className="mt-2 text-sm text-red-600">
              Check your Unsplash access key in the <code>.env</code> file.
            </p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <PhotoGrid photos={photos} onPhotoSelect={setSelectedPhotoId} />
            <div className="mt-8">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                disabled={isFetching}
              />
            </div>
          </>
        )}
      </main>

      <PhotoModal photoId={selectedPhotoId} onClose={() => setSelectedPhotoId(null)} />

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        Photos provided by{' '}
        <a
          href="https://unsplash.com"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-indigo-600 hover:underline"
        >
          Unsplash
        </a>
      </footer>
    </div>
  )
}
