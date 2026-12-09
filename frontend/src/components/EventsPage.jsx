import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'

export default function EventsPage({ events, settings, onViewDetails, isHome = false }) {
  const [selectedEvent, setSelectedEvent] = useState(null)
  const fallbackLogo = settings?.logoRound
  const eventsList = Array.isArray(events) ? events : []

  useEffect(() => {
    if (!selectedEvent) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedEvent(null)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [selectedEvent])

  const getEventCardImage = (ev) => ev?.logo || ev?.coverImage || fallbackLogo
  const getEventPopupImage = (ev) => ev?.coverImage || ev?.logo || fallbackLogo

  return (
    <section
      className={isHome ? 'section events-home-section' : 'section events-page'}
      id="events"
    >
      <div className="wrap">
        <motion.div
          className="events-page-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Programmes &amp; Initiatives</span>
          <h2 className="h-sec" style={{ marginTop: '0.6rem' }}>
            Chapter <em>Events</em>
          </h2>
          <p className="events-page-sub">
            Flagship conventions, technical workshops, coding sprints and community gatherings across Kerala.
          </p>
        </motion.div>

        {eventsList.length > 0 ? (
          <div className="events-page-grid">
            {eventsList.map((ev, idx) => {
              const imgSrc = getEventCardImage(ev)
              const initials = (ev.title || 'EV').slice(0, 2).toUpperCase()

              return (
                <motion.article
                  key={ev._id || ev.title}
                  className="events-page-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="events-page-card-top">
                    <div className="events-page-logo-wrap">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={`${ev.title} logo`}
                          className="events-page-logo"
                          loading="lazy"
                        />
                      ) : (
                        <div className="events-page-logo events-page-logo-fallback" aria-hidden="true">
                          {initials}
                        </div>
                      )}
                    </div>
                    {(ev.category || ev.date) && (
                      <span className="events-meta-pill">
                        {[ev.category, ev.date].filter(Boolean).join(' · ')}
                      </span>
                    )}
                    <h3 className="events-page-title">{ev.title}</h3>
                  </div>

                  <div className="events-card-actions">
                    {onViewDetails && (
                      <button
                        type="button"
                        className="btn btn-primary events-know-btn"
                        onClick={() => onViewDetails(ev)}
                      >
                        View details <ArrowUpRight size={15} />
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-ghost events-know-btn"
                      onClick={() => setSelectedEvent(ev)}
                    >
                      Know more
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <p className="team-page-empty" style={{ textAlign: 'center' }}>
            No events listed yet.
          </p>
        )}
      </div>

      {selectedEvent && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedEvent(null)
          }}
          role="presentation"
        >
          <div
            className="event-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-detail-title"
          >
            <button
              type="button"
              className="modal-close event-detail-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
            >
              <X size={18} />
            </button>

            <div className="event-detail-body">
              {getEventPopupImage(selectedEvent) ? (
                <img
                  src={getEventPopupImage(selectedEvent)}
                  alt={`${selectedEvent.title} cover image`}
                  className="events-page-logo event-detail-logo"
                />
              ) : (
                <div className="events-page-logo event-detail-logo events-page-logo-fallback" aria-hidden="true">
                  {(selectedEvent.title || 'EV').slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="event-detail-content">
                {(selectedEvent.category || selectedEvent.date) && (
                  <span className="events-meta-pill">
                    {[selectedEvent.category, selectedEvent.date].filter(Boolean).join(' · ')}
                  </span>
                )}
                <h3 id="event-detail-title" className="event-detail-title">
                  {selectedEvent.title}
                </h3>
                <span className="event-detail-divider" aria-hidden="true"></span>
                <p className="event-detail-desc">
                  {selectedEvent.description ||
                    (selectedEvent.metaTags?.length
                      ? selectedEvent.metaTags.join(' · ')
                      : 'Details coming soon.')}
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {onViewDetails && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        const target = selectedEvent
                        setSelectedEvent(null)
                        onViewDetails(target)
                      }}
                    >
                      View all posters <ArrowUpRight size={16} />
                    </button>
                  )}
                  {selectedEvent.link && (
                    <a
                      href={selectedEvent.link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost"
                    >
                      Register / Details <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
