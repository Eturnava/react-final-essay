import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { photoRepository } from '@/api/photoRepository'
import {
  CACHE_TIME,
  PHOTOS_PER_PAGE,
  QUERY_KEYS,
  SEARCH_DEBOUNCE_MS,
} from '@/api/config'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'

export function usePhotoGallery() {
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)

  const debouncedQuery = useDebouncedValue(searchInput.trim(), SEARCH_DEBOUNCE_MS)

  const queryKey = useMemo(
    () => QUERY_KEYS.photos.list(debouncedQuery, page),
    [debouncedQuery, page],
  )

  const photosQuery = useQuery({
    queryKey,
    queryFn: () =>
      debouncedQuery
        ? photoRepository.searchPhotos(debouncedQuery, page, PHOTOS_PER_PAGE)
        : photoRepository.listPhotos(page, PHOTOS_PER_PAGE),
    staleTime: CACHE_TIME.photos,
    gcTime: CACHE_TIME.photos,
    placeholderData: (previousData) => previousData,
  })

  const handleSearchChange = (value: string) => {
    setSearchInput(value)
    setPage(1)
  }

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return {
    searchInput,
    debouncedQuery,
    page,
    photos: photosQuery.data?.photos ?? [],
    totalPages: photosQuery.data?.totalPages ?? 1,
    total: photosQuery.data?.total ?? 0,
    isLoading: photosQuery.isLoading,
    isFetching: photosQuery.isFetching,
    isError: photosQuery.isError,
    error: photosQuery.error,
    handleSearchChange,
    handlePageChange,
  }
}
