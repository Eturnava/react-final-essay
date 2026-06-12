import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { GalleryPage } from '@/pages/GalleryPage'
import { CACHE_TIME } from '@/api/config'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: CACHE_TIME.photos,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GalleryPage />
    </QueryClientProvider>
  )
}
