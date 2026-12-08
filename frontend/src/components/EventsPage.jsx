import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const EVENTS_LIST = [
  {
    id: 'akcssc',
    title: 'AKCSSC',
    description:
      'All Kerala Computer Society Student Convention (AKCSSC) is the flagship annual gathering of IEEE Computer Society student members across Kerala, bringing together technical sessions, leadership workshops, and networking.',
  },
  {
    id: 'bridge-the-gap',
    title: 'Bridge the gap',
    description:
      'Bridge the Gap is a focused initiative designed to connect academic learning with industry expectations through hands-on sessions, mentorship, and practical engineering insights.',
  },
  {
    id: 'slash-key',
    title: 'Slash Key',
    description:
      'Slash Key is a flagship technical and coding event featuring competitive programming, problem-solving challenges, and developer-focused sessions for students across the chapter.',
  },
  {
    id: 'colloqium',
    title: 'Colloqium',
    description:
      'Colloqium brings together researchers, academics, and industry practitioners for in-depth technical discussions, paper presentations, and emerging computing trends.',
  },
  {
    id: 'informatyka',
    title: 'Informatyka',
    description:
      'Informatyka is a signature computing conclave celebrating innovation, technical quizzes, workshops, and collaborative learning among student branches in Kerala.',
  },
  {
    id: 'sync',
    title: 'Sync',
    description:
      'Sync is a chapter-wide coordination and community engagement programme that aligns student branch chapters, volunteers, and leadership teams for impactful annual initiatives.',
  },
  {
    id: 'upskill',
    title: 'UpSkill',
    description:
      'UpSkill is a series of structured technical workshops and bootcamps aimed at helping students and young professionals build in-demand skills in modern software and computing.',
  },
]

export default function EventsPage({ settings }) {
  const [selectedEvent, setSelectedEvent] = useState(null)
  const logoSrc = settings?.logoRound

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

  return (
    <section className="section events-page">
      <div className="wrap">
        <div className="events-page-head">
          <h2 className="h-sec">Events</h2>
        </div>

        <div className="events-page-grid">
          {EVENTS_LIST.map((ev) => (
            <article key={ev.id} className="events-page-card">
              <div className="events-page-card-top">
                {logoSrc ? (
                  <img
                    src={logoSrc}
                    alt={`${ev.title} logo`}
                    className="events-page-logo"
                  />
                ) : (
                  <div className="events-page-logo events-page-logo-fallback" aria-hidden="true">
                    {ev.title.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <h3 className="events-page-title">{ev.title}</h3>
              </div>

              <button
                type="button"
                className="btn btn-ghost events-know-btn"
                onClick={() => setSelectedEvent(ev)}
              >
                Know more
              </button>
            </article>
          ))}
        </div>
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
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${selectedEvent.title} logo`}
                  className="events-page-logo"
                />
              ) : (
                <div className="events-page-logo events-page-logo-fallback" aria-hidden="true">
                  {selectedEvent.title.slice(0, 2).toUpperCase()}
                </div>
              )}
              <h3 id="event-detail-title" className="event-detail-title">
                {selectedEvent.title}
              </h3>
              <p className="event-detail-desc">{selectedEvent.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
