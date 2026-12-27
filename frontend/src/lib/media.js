// Helpers for the plain image URLs that lib/sanity hands to the components.

const isSanityImage = (url) => typeof url === 'string' && url.includes('cdn.sanity.io/images/')

const withParam = (url, param) => `${url}${url.includes('?') ? '&' : '?'}${param}`

// Ask the Sanity CDN for a smaller file. Other URLs pass through untouched.
export const sized = (url, width) => (isSanityImage(url) ? withParam(url, `w=${width}`) : url)

// The current logo file has wide white margins. Show it cropped; any other logo is shown whole.
const LOGO_CROPS = { e6bb3a3eaf1edcf4b49f4aa15321c949b4eeac9e: 'rect=364,770,1434,614' }

export function logoUrl(url) {
  if (!isSanityImage(url)) return url || '/assets/img/logo-trim.png'
  const id = Object.keys(LOGO_CROPS).find((key) => url.includes(key))
  return sized(id ? withParam(url, LOGO_CROPS[id]) : url, 600)
}

// Photo of a galleryItem by its _id. If it was deleted in the Studio, use another one.
export function galleryPhoto(items, id, width = 1000) {
  const list = (items ?? []).filter((item) => item.image)
  if (!list.length) return null
  const index = Math.max(0, (parseInt(String(id).replace(/\D/g, ''), 10) || 1) - 1)
  const item = list.find((entry) => entry._id === id) ?? list[index % list.length]
  return sized(item.image, width)
}
