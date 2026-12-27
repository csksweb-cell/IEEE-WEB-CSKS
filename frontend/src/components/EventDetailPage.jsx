import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { sized } from '../lib/media'
import { Link } from '../lib/router'
import { Button, Lightbox, Reveal, Stage } from './ui'

// Cover image first, then every poster; the same file is never shown twice
function getPosters(event) {
  const items = [
    event.coverImage && { key: 'cover-image', src: event.coverImage, caption: '' },
    ...(event.posters ?? []).map((p, idx) => ({ key: p.key || `poster-${idx}`, src: p.src, caption: p.caption || '' })),
  ]
  const seen = new Set()
  return items.filter((item) => item?.src && !seen.has(item.src) && seen.add(item.src))
}

export default function EventDetailPage({ event }) {
  const [poster, setPoster] = useState(null)
  const back = (
    <Link className="back" to="/events">
      <ArrowLeft className="i" aria-hidden="true" /> Back to Events
    </Link>
  )

  if (!event) return <Stage over={back} title="Event not found." />

  const posters = getPosters(event)
  const meta = [event.category, event.date].map((v) => v?.trim()).filter(Boolean).join(' · ')

  return (
    <>
      <Stage
        cover
        long={(event.title || '').length > 24}
        over={
          <>
            {back}
            {meta && <p className="meta">{meta}</p>}
          </>
        }
        title={event.title}
        images={[sized(event.coverImage || event.logo, 1800)]}
      />

      <section className="sheet w">
        <div className="in">
          <Reveal className="det">
            <p>{event.description}</p>
            <div>
              {event.metaTags?.length > 0 && (
                <ul className="tags">
                  {event.metaTags.map((tag, idx) => (
                    <li key={idx}>{tag}</li>
                  ))}
                </ul>
              )}
              {event.link && <Button to={event.link}>Register / Official Link</Button>}
            </div>
          </Reveal>

          <Reveal as="h2" className="ph">
            Event Posters
          </Reveal>
          {posters.length > 0 ? (
            <div className="posters" tabIndex={0} role="region" aria-label="Event posters">
              {posters.map((item, i) => {
                const alt = item.caption || `${event.title} poster ${i + 1}`
                return (
                  <Reveal as="figure" key={item.key} delay={Math.min(i, 5)}>
                    <button
                      type="button"
                      onClick={() => setPoster({ src: sized(item.src, 2000), caption: item.caption, alt })}
                      aria-label={`View ${event.title} poster ${i + 1} full size`}
                    >
                      <img src={sized(item.src, 900)} alt={alt} />
                    </button>
                    {item.caption && <figcaption>{item.caption}</figcaption>}
                  </Reveal>
                )
              })}
            </div>
          ) : (
            <p className="empty">No posters added for this event yet.</p>
          )}
        </div>
      </section>

      <Lightbox image={poster} onClose={() => setPoster(null)} />
    </>
  )
}
