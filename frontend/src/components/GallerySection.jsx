import React, { useRef, useState } from 'react'
import { galleryPhoto, sized } from '../lib/media'
import { clamp, useScrollFrame } from '../lib/scroll'
import { Lightbox, Reveal, Stage } from './ui'

export default function GallerySection({ items }) {
  const ref = useRef(null)
  const [photo, setPhoto] = useState(null)
  const photos = (items ?? []).filter((item) => item.image)
  const columns = [0, 1, 2].map((c) => photos.filter((_, i) => i % 3 === c))

  useScrollFrame(() => {
    ref.current.style.setProperty('--s2', clamp(window.scrollY / (window.innerHeight * 1.4)))
  })

  return (
    <>
      <Stage
        title={
          <>
            Every story,
            <br />
            together.
          </>
        }
        images={['gal-01', 'gal-04', 'gal-08'].map((id) => galleryPhoto(items, id))}
      />
      <section className="sheet w" ref={ref}>
        {photos.length === 0 && <p className="in empty">No photos added yet.</p>}
        <div className="in gal">
          {columns.map((column, c) => (
            <div key={c}>
              {column.map((item) => (
                <Reveal
                  as="button"
                  type="button"
                  key={item._id || item.title}
                  aria-label={`Enlarge ${item.title || 'photo'}`}
                  onClick={() => setPhoto({ src: sized(item.image, 2000), caption: item.title })}
                >
                  <img src={sized(item.image, 900)} alt={item.title || ''} />
                  {item.title && <span className="c">{item.title}</span>}
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </section>
      <Lightbox image={photo} onClose={() => setPhoto(null)} />
    </>
  )
}
