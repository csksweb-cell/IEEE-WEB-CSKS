import { createClient } from '@sanity/client'
import { getSanityConfig } from './config'

export function getClient() {
  const { projectId, dataset, apiVersion } = getSanityConfig()

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
  })
}
