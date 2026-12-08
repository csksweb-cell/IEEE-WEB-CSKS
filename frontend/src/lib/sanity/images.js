import imageUrlBuilder from '@sanity/image-url'
import { getClient } from './client'

export function imageUrl(source) {
  if (!source) return null

  // Seed/fixture values and other plain paths are already usable URLs.
  if (typeof source === 'string') return source

  if (!source.asset) return null

  try {
    const builder = imageUrlBuilder(getClient())
    return builder.image(source).auto('format').fit('max').url()
  } catch (err) {
    console.warn('Error generating image URL:', err)
    return null
  }
}
