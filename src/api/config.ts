import axios from 'axios'

const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY

if (!accessKey) {
  console.warn(
    'Missing VITE_UNSPLASH_ACCESS_KEY. Add it to a .env file — see .env.example.',
  )
}

export const unsplashClient = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${accessKey ?? ''}`,
    'Accept-Version': 'v1',
  },
})

export const PHOTOS_PER_PAGE = 20

export const SEARCH_DEBOUNCE_MS = 400

export const QUERY_KEYS = {
  photos: {
    all: ['photos'] as const,
    list: (query: string, page: number) =>
      [...QUERY_KEYS.photos.all, 'list', query, page] as const,
  },
  photo: {
    detail: (id: string) => ['photo', 'detail', id] as const,
  },
} as const

export const CACHE_TIME = {
  photos: 1000 * 60 * 10,
  photoDetail: 1000 * 60 * 30,
} as const
