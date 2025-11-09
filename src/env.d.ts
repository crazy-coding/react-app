// Vite environment typings for import.meta.env
interface ImportMetaEnv {
  readonly VITE_API_BASE?: string
  // add other VITE_ env vars here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
