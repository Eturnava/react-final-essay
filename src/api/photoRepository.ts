import { unsplashClient } from '@/api/config'
import type {
  IPhotoRepository,
  PaginatedPhotos,
  PhotoDetail,
  PhotoSummary,
  SearchPhotosResponse,
} from '@/types/photo'

function parseLastPageFromLink(linkHeader: string | undefined): number | null {
  if (!linkHeader) return null

  const lastMatch = linkHeader.match(/<[^>]*[?&]page=(\d+)[^>]*>;\s*rel="last"/)
  return lastMatch ? Number(lastMatch[1]) : null
}

function parseTotalPages(
  headers: Record<string, string>,
  perPage: number,
  total: number,
  photoCount: number,
): number {
  const lastPage = parseLastPageFromLink(headers.link)
  if (lastPage) return lastPage

  const headerTotal = Number(headers['x-total'])
  if (Number.isFinite(headerTotal) && headerTotal > 0) {
    return Math.max(1, Math.ceil(headerTotal / perPage))
  }

  if (total > 0) {
    return Math.max(1, Math.ceil(total / perPage))
  }

  return photoCount >= perPage ? 2 : 1
}

function mapListResponse(
  photos: PhotoSummary[],
  headers: Record<string, string>,
  perPage: number,
  total?: number,
): PaginatedPhotos {
  const resolvedTotal = total ?? (Number(headers['x-total']) || photos.length)
  return {
    photos,
    total: resolvedTotal,
    totalPages: parseTotalPages(headers, perPage, resolvedTotal, photos.length),
  }
}

class UnsplashPhotoRepository implements IPhotoRepository {
  async listPhotos(page: number, perPage: number): Promise<PaginatedPhotos> {
    const response = await unsplashClient.get<PhotoSummary[]>('/photos', {
      params: { page, per_page: perPage },
    })

    return mapListResponse(response.data, response.headers as Record<string, string>, perPage)
  }

  async searchPhotos(
    query: string,
    page: number,
    perPage: number,
  ): Promise<PaginatedPhotos> {
    const response = await unsplashClient.get<SearchPhotosResponse>('/search/photos', {
      params: { query, page, per_page: perPage },
    })

    return mapListResponse(
      response.data.results,
      response.headers as Record<string, string>,
      perPage,
      response.data.total,
    )
  }

  async getPhotoById(id: string): Promise<PhotoDetail> {
    const response = await unsplashClient.get<PhotoDetail>(`/photos/${id}`)
    return response.data
  }
}

export const photoRepository: IPhotoRepository = new UnsplashPhotoRepository()
