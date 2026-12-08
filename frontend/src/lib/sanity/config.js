const env = import.meta.env ?? {}

export function getSanityConfig() {
  const projectId = (env.VITE_SANITY_PROJECT_ID || '').trim()
  const dataset = (env.VITE_SANITY_DATASET || '').trim()

  return {
    projectId,
    dataset,
    apiVersion: env.VITE_SANITY_API_VERSION || '2024-01-01',
    timeout: Number(env.VITE_SANITY_TIMEOUT_MS) || 8000,
    useCdn: false,
    configured: Boolean(projectId && dataset),
  }
}
