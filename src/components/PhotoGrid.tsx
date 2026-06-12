import type { PhotoSummary } from '@/types/photo'
import { PhotoCard } from '@/components/PhotoCard'

interface PhotoGridProps {
  photos: PhotoSummary[]
  onPhotoSelect: (photoId: string) => void
}

export function PhotoGrid({ photos, onPhotoSelect }: PhotoGridProps) {
  if (photos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
        <p className="text-lg font-medium text-slate-700">No photos found</p>
        <p className="mt-2 text-sm text-slate-500">Try a different search term.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} onSelect={onPhotoSelect} />
      ))}
    </div>
  )
}
