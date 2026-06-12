import { useQuery } from '@tanstack/react-query'
import { photoRepository } from '@/api/photoRepository'
import { CACHE_TIME, QUERY_KEYS } from '@/api/config'

export function usePhotoDetail(photoId: string | null) {
  return useQuery({
    queryKey: QUERY_KEYS.photo.detail(photoId ?? ''),
    queryFn: () => photoRepository.getPhotoById(photoId!),
    enabled: Boolean(photoId),
    staleTime: CACHE_TIME.photoDetail,
    gcTime: CACHE_TIME.photoDetail,
  })
}
