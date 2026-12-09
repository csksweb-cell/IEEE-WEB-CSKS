import { getClient } from './client'
import { getSanityConfig } from './config'
import { imageUrl } from './images'
import { allContentQuery } from './queries'

export const CONTENT_SECTIONS = [
  'settings',
  'hero',
  'homeStatistics',
  'ongoingEvents',
  'storyChapters',
  'pillars',
  'stats',
  'events',
  'teamMembers',
  'galleryItems',
]

const IMAGE_FIELDS = {
  settings: ['logo', 'logoRound'],
  ongoingEvents: ['poster'],
  storyChapters: ['image'],
  events: ['coverImage', 'logo'],
  teamMembers: ['photo'],
  galleryItems: ['image'],
}

function normalizeDoc(section, doc) {
  if (!doc) return null

  const fields = IMAGE_FIELDS[section] || []
  const normalized = { ...doc }

  fields.forEach((field) => {
    if (field in normalized) {
      normalized[field] = imageUrl(normalized[field])
    }
  })

  if (section === 'events' && Array.isArray(normalized.posters)) {
    normalized.posters = normalized.posters
      .map((poster, idx) => {
        const src = imageUrl(poster)
        if (!src) return null
        return {
          key: poster?._key || `poster-${idx}`,
          src,
          caption: poster?.caption || '',
        }
      })
      .filter(Boolean)
  }

  return normalized
}

function normalizeList(section, value) {
  if (!Array.isArray(value)) return []

  return value.map((doc) => normalizeDoc(section, doc)).filter(Boolean)
}

export function normalizeContent(result) {
  const source = result ?? {}

  return {
    settings: normalizeDoc('settings', source.settings),
    hero: normalizeDoc('hero', source.hero),
    homeStatistics: normalizeDoc('homeStatistics', source.homeStatistics),
    ongoingEvents: normalizeList('ongoingEvents', source.ongoingEvents),
    storyChapters: normalizeList('storyChapters', source.storyChapters),
    pillars: normalizeList('pillars', source.pillars),
    stats: normalizeList('stats', source.stats),
    events: normalizeList('events', source.events),
    teamMembers: normalizeList('teamMembers', source.teamMembers),
    galleryItems: normalizeList('galleryItems', source.galleryItems),
  }
}

export function isContentEmpty(data) {
  if (!data) return true

  return CONTENT_SECTIONS.every((section) => {
    const value = data[section]

    if (value == null) return true
    if (Array.isArray(value)) return value.length === 0
    if (typeof value === 'object') return Object.keys(value).length === 0

    return false
  })
}

export async function fetchSiteContent() {
  const config = getSanityConfig()

  if (!config.configured) {
    return {
      data: null,
      status: 'error',
      source: null,
      reason: 'Sanity is not configured (set VITE_SANITY_PROJECT_ID and VITE_SANITY_DATASET).',
    }
  }

  try {
    const client = getClient()
    const result = await client.fetch(allContentQuery, {}, { timeout: config.timeout })
    const data = normalizeContent(result)

    return {
      data,
      status: 'ready',
      source: 'sanity',
      reason: isContentEmpty(data) ? 'Sanity returned no content for this dataset.' : null,
    }
  } catch (err) {
    return {
      data: null,
      status: 'error',
      source: null,
      reason: err instanceof Error ? err.message : String(err),
    }
  }
}
