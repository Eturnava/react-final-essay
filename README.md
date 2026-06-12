# Unsplash Gallery

A React + TypeScript photo gallery powered by the [Unsplash API](https://unsplash.com/documentation).

## Features

- Browse up to **20 photos per page** with pagination
- **Instant search** with debounced API requests (no request on every keystroke)
- **React Query caching** — repeated searches, pagination, and photo detail views reuse cached data
- **Photo modal** with full-resolution image and metadata
- Clean architecture with SOLID-friendly separation (repository, hooks, presentational components)

## Stack

- React 19 + Vite + TypeScript
- Axios
- TanStack React Query
- Tailwind CSS

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from the example:

```bash
cp .env.example .env
```

3. Add your Unsplash Access Key from [unsplash.com/developers](https://unsplash.com/developers):

```
VITE_UNSPLASH_ACCESS_KEY=your_access_key_here
```

4. Start the dev server:

```bash
npm run dev
```

## Architecture

```
src/
├── api/              # Axios client + repository (data layer)
├── hooks/            # React Query hooks + debounce utility
├── components/       # Presentational UI components
├── pages/            # Page-level composition
└── types/            # Shared TypeScript interfaces
```

- **Single Responsibility**: UI, data fetching, and API access live in separate modules
- **Dependency Inversion**: Components consume `IPhotoRepository` through hooks, not axios directly
- **Caching**: Query keys include search term + page for lists, and photo id for details

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
