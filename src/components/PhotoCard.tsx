import type { PhotoSummary } from '@/types/photo'

interface PhotoCardProps {
  photo: PhotoSummary
  onSelect: (photoId: string) => void
}

export function PhotoCard({ photo, onSelect }: PhotoCardProps) {
  const title = photo.description ?? photo.alt_description ?? 'Untitled photo'

  return (
    <button
      type="button"
      onClick={() => onSelect(photo.id)}
      className="group relative overflow-hidden rounded-xl bg-slate-100 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      <img
        src={photo.urls.small}
        alt={title}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <p className="line-clamp-2 text-sm font-medium text-white">{title}</p>
        <p className="text-xs text-white/80">by {photo.user.name}</p>
      </div>
    </button>
  )
}
