import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react'

export default function EventDetailPage({ event, onBack, backLabel = 'Back to Events' }) {
  const [lightboxPoster, setLightboxPoster] = useState(null)

  useEffect(() => {
    if (!lightboxPoster) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxPoster(null)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [lightboxPoster])

  if (!event) {
    return (
      <section className="section event-detail-page">
        <div className="wrap">
          <button type="button" className="btn btn-ghost" onClick={onBack}>
            <ArrowLeft size={16} /> {backLabel}
          </button>
          <p className="team-page-empty" style={{ marginTop: '2rem', textAlign: 'center' }}>
            Event not found.
          </p>
        </div>
      </section>
    )
  }

  const posterItems = []
  const seenUrls = new Set()

  if (Array.isArray(event.posters)) {
    event.posters.forEach((p, idx) => {
      if (p?.src && !seenUrls.has(p.src)) {
        seenUrls.add(p.src)
        posterItems.push({
          key: p.key || `poster-${idx}`,
          src: p.src,
          caption: p.caption || '',
        })
      }
    })
  }

  if (event.coverImage && !seenUrls.has(event.coverImage)) {
    seenUrls.add(event.coverImage)
    posterItems.unshift({
      key: 'cover-image',
      src: event.coverImage,
      caption: '',
    })
  }

  return (
    <section className="section event-detail-page">
      <div className="wrap">
        <div className="event-detail-topbar">
          <button type="button" className="btn btn-ghost event-back-btn" onClick={onBack}>
            <ArrowLeft size={16} /> {backLabel}
          </button>
        </div>

        <motion.div
          className="event-detail-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {(event.category || event.date) && (
            <span className="events-meta-pill">
              {[event.category, event.date].filter(Boolean).join(' · ')}
            </span>
          )}
          <h2 className="h-sec">{event.title}</h2>
          <span className="event-detail-divider" aria-hidden="true"></span>
          {event.description && <p className="event-detail-page-desc">{event.description}</p>}

          {event.metaTags?.length > 0 && (
            <div className="event-detail-tags">
              {event.metaTags.map((tag, idx) => (
                <span key={idx} className="event-detail-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {event.link && (
            <a
              href={event.link}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ marginTop: '0.5rem' }}
            >
              Register / Official Link <ArrowUpRight size={16} />
            </a>
          )}
        </motion.div>

        <div className="event-posters-section">
          <div className="event-posters-head">
            <span className="eyebrow">Gallery</span>
            <h3 className="event-posters-heading">
              Event <em>Posters</em>
            </h3>
          </div>

          {posterItems.length > 0 ? (
            <div className="event-posters-grid">
              {posterItems.map((poster, idx) => (
                <motion.figure
                  key={poster.key}
                  className="event-poster-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    className="event-poster-btn"
                    onClick={() => setLightboxPoster(poster)}
                    aria-label={`View ${event.title} poster ${idx + 1} full size`}
                  >
                    <img
                      src={poster.src}
                      alt={poster.caption || `${event.title} poster ${idx + 1}`}
                      className="event-poster-img"
                      loading="lazy"
                    />
                  </button>
                  {poster.caption && (
                    <figcaption className="event-poster-cap">{poster.caption}</figcaption>
                  )}
                </motion.figure>
              ))}
            </div>
          ) : (
            <p className="team-page-empty" style={{ textAlign: 'center' }}>
              No posters added for this event yet.
            </p>
          )}
        </div>
      </div>

      {lightboxPoster && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPoster(null)
          }}
          role="presentation"
        >
          <div className="event-poster-lightbox" role="dialog" aria-modal="true">
            <button
              type="button"
              className="modal-close event-detail-close"
              onClick={() => setLightboxPoster(null)}
              aria-label="Close poster preview"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxPoster.src}
              alt={lightboxPoster.caption || `${event.title} poster`}
              className="event-poster-lightbox-img"
            />
            {lightboxPoster.caption && (
              <p className="event-poster-lightbox-cap">{lightboxPoster.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
