import { sized } from './media'

// Head box inside a portrait, as fractions of the image: centre x, top y, width; plus the image ratio
const DEFAULT_HEAD = [0.5, 0.03, 0.46, 0.92]
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const cache = new Map()

function readHead(img) {
  const w = 160
  const ratio = img.naturalWidth / img.naturalHeight
  const h = Math.round(w / ratio)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  // Left and right edge of the cut-out person on every row
  const rows = []
  for (let y = 0; y < h; y++) {
    let left = -1
    let right = -1
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 128) {
        if (left < 0) left = x
        right = x
      }
    }
    if (left >= 0) rows.push([y, left, right])
  }
  if (rows.length < 10) return [...DEFAULT_HEAD.slice(0, 3), ratio]

  const top = rows.slice(0, Math.max(6, Math.round(rows.length * 0.3)))
  const byValue = (a, b) => a - b
  const centre = top.map((r) => (r[1] + r[2]) / 2 / w).sort(byValue)[top.length >> 1]
  const width = top.map((r) => (r[2] - r[1]) / w).sort(byValue)[Math.floor(top.length * 0.7)]
  const start = rows[0][0] / h

  // A photo with its background still in place: assume a centred portrait
  if (width > 0.9) return [0.5, 0.1, 0.5, ratio]
  return [
    width > 0.46 && Math.abs(centre - 0.5) > 0.06 ? (centre + 0.5) / 2 : centre,
    start,
    start < 0.1 ? clamp(width, 0.445, 0.49) : width,
    ratio,
  ]
}

export function measureHead(photo) {
  if (!cache.has(photo)) {
    cache.set(
      photo,
      new Promise((resolve) => {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = () => {
          try {
            resolve(readHead(img))
          } catch {
            resolve(DEFAULT_HEAD)
          }
        }
        img.onerror = () => resolve(DEFAULT_HEAD)
        img.src = sized(photo, 160)
      })
    )
  }
  return cache.get(photo)
}

// Fewer, larger people at the back and more at the front. The first person stands at the back centre.
export function arrange(W, H, heads) {
  const n = heads.length
  if (!n || !W || !H) return []

  let best = null
  for (let rows = Math.min(3, n); rows < 9 && rows <= n; rows++) {
    const weights = Array.from({ length: rows }, (_, i) => (rows > 1 ? 0.62 + (0.38 * i) / (rows - 1) : 1))
    const total = weights.reduce((a, b) => a + b)
    const counts = weights.map((v) => Math.floor((v / total) * n))
    let left = n - counts.reduce((a, b) => a + b)
    for (let i = rows - 1; left > 0; left--, i = (i - 1 + rows) % rows) counts[i]++
    const widest = Math.max(...counts)
    const tall = 1.6 * (rows - 1) + 2
    const head = Math.min(H / tall, W / widest / 1.16, 170)
    const score = head * (0.5 + (0.5 * head * tall) / H)
    if (!best || score > best.score) best = { head, counts: counts.filter(Boolean), widest, score }
  }

  const { head, counts, widest } = best
  const rows = counts.length
  const gap = Math.min(W / widest, head * 1.75)
  const places = []

  counts.forEach((count, row) => {
    const mid = (count - 1) / 2
    const front = row === rows - 1
    const slots = Array.from({ length: count }, (_, i) => i).sort(
      (a, b) => Math.abs(a - mid) - Math.abs(b - mid) || a - b
    )
    slots.forEach((slot) => {
      const i = places.length
      const [hx, hy, hw, ratio] = heads[i]
      const off = slot - mid
      const lead = i === 0 && !front
      const size = head * (lead ? 1.25 : front ? 1 : 1.08)
      const width = size / hw
      const x = W / 2 + off * gap
      const top =
        H -
        head * 1.75 -
        (rows - 1 - row) * head * 1.6 -
        (lead ? head * 0.24 : 0) -
        (1 - (off / Math.max(1, mid)) ** 2) * head * 0.15
      places.push({
        x,
        top,
        front,
        image: {
          width,
          left: x - hx * width,
          top: top - (hy * width) / ratio,
          zIndex: row * 20 + 10 - Math.round(Math.abs(off)),
          transformOrigin: `${hx * 100}% 40%`,
          '--row': row,
        },
        face: { width: size, height: size * 1.35, left: x - size / 2, top, zIndex: 300 + row },
      })
    })
  })
  return places
}
