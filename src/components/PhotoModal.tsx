import { useEffect } from 'react'
import { usePhotoDetail } from '@/hooks/usePhotoDetail'

interface PhotoModalProps {
  photoId: string | null
  onClose: () => void
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
  }).format(new Date(value))
}

export function PhotoModal({ photoId, onClose }: PhotoModalProps) {
  const { data: photo, isLoading, isError } = usePhotoDetail(photoId)

  useEffect(() => {
    if (!photoId) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [photoId, onClose])

  if (!photoId) {
    return null
  }

  const title = photo?.description ?? photo?.alt_description ?? 'Photo details'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo details"
          className="absolute right-4 top-4 z-10 rounded-full bg-black/60 px-3 py-1 text-sm font-medium text-white transition hover:bg-black/80"
        >
          Close
        </button>

        {isLoading && (
          <div className="flex min-h-80 items-center justify-center">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-500" />
          </div>
        )}

        {isError && (
          <div className="p-8 text-center">
            <p className="text-lg font-medium text-slate-800">Unable to load photo details.</p>
          </div>
        )}

        {photo && (
          <div className="grid gap-0 lg:grid-cols-[1.4fr_1fr]">
            <div className="bg-slate-950">
              <img
                src={photo.urls.full}
                alt={title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h2 id="photo-modal-title" className="text-2xl font-semibold text-slate-900">
                  {title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">Published {formatDate(photo.created_at)}</p>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={photo.user.profile_image.medium}
                  alt={photo.user.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-slate-900">{photo.user.name}</p>
                  <a
                    href={photo.user.links.html}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-indigo-600 hover:underline"
                  >
                    @{photo.user.username}
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-slate-500">Dimensions</dt>
                  <dd className="font-medium text-slate-900">
                    {photo.width} x {photo.height}px
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Likes</dt>
                  <dd className="font-medium text-slate-900">{photo.likes}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Color</dt>
                  <dd className="flex items-center gap-2 font-medium text-slate-900">
                    <span
                      className="inline-block h-4 w-4 rounded-full border border-slate-200"
                      style={{ backgroundColor: photo.color }}
                    />
                    {photo.color}
                  </dd>
                </div>
                {photo.location?.name && (
                  <div>
                    <dt className="text-slate-500">Location</dt>
                    <dd className="font-medium text-slate-900">{photo.location.name}</dd>
                  </div>
                )}
              </dl>

              {photo.tags && photo.tags.length > 0 && (
                <div>
                  <p className="mb-2 text-sm text-slate-500">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {photo.tags.slice(0, 8).map((tag) => (
                      <span
                        key={tag.title}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tag.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 border-t border-slate-100 pt-4 text-sm">
                <p className="text-slate-500">Resolution preview</p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={photo.urls.thumb}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-center hover:bg-slate-50"
                  >
                    Thumb
                  </a>
                  <a
                    href={photo.urls.small}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-center hover:bg-slate-50"
                  >
                    Small
                  </a>
                  <a
                    href={photo.urls.regular}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-center hover:bg-slate-50"
                  >
                    Regular
                  </a>
                  <a
                    href={photo.urls.full}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-center hover:bg-slate-50"
                  >
                    Full
                  </a>
                </div>
              </div>

              <a
                href={photo.links.html}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                View on Unsplash
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
