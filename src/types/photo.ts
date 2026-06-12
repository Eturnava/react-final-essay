export interface PhotoUrls {
  raw: string
  full: string
  regular: string
  small: string
  thumb: string
}

export interface PhotoUser {
  id: string
  username: string
  name: string
  portfolio_url: string | null
  profile_image: {
    small: string
    medium: string
    large: string
  }
  links: {
    html: string
  }
}

export interface PhotoLinks {
  self: string
  html: string
  download: string
  download_location: string
}

export interface PhotoSummary {
  id: string
  created_at: string
  updated_at: string
  width: number
  height: number
  color: string
  blur_hash: string
  description: string | null
  alt_description: string | null
  urls: PhotoUrls
  links: PhotoLinks
  user: PhotoUser
  likes: number
}

export interface PhotoDetail extends PhotoSummary {
  exif?: Record<string, unknown>
  location?: {
    name: string | null
    city: string | null
    country: string | null
  }
  tags?: Array<{ title: string }>
}

export interface PaginatedPhotos {
  photos: PhotoSummary[]
  totalPages: number
  total: number
}

export interface SearchPhotosResponse {
  total: number
  total_pages: number
  results: PhotoSummary[]
}

export interface PhotosQueryParams {
  page: number
  perPage: number
  query: string
}

export interface IPhotoRepository {
  listPhotos(page: number, perPage: number): Promise<PaginatedPhotos>
  searchPhotos(query: string, page: number, perPage: number): Promise<PaginatedPhotos>
  getPhotoById(id: string): Promise<PhotoDetail>
}
