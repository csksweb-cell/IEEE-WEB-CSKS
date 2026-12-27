import React, { useState } from 'react'
import { galleryPhoto, sized } from '../lib/media'
import { eventKey, eventPath } from '../lib/router'
import { Button, Modal, Reveal, Stage } from './ui'

const metaLine = (ev) =>
  [ev.category, ev.date].map((v) => v?.trim()).filter(Boolean).join(' · ')

export default function EventsPage({ events, settings, galleryItems }) {
  const [selectedEvent, setSelectedEvent] = useState(null)
  const fallbackLogo = settings?.logoRound
  const eventsList = events ?? []
  const popupImage = selectedEvent && (selectedEvent.coverImage || selectedEvent.logo || fallbackLogo)

  return (
    <>
      <Stage
        over={<p className="meta">Programmes &amp; Initiatives</p>}
        title="Chapter Events"
        sub="Flagship conventions, technical workshops, coding sprints and community gatherings across Kerala."
        images={['gal-03', 'gal-05', 'gal-08'].map((id) => galleryPhoto(galleryItems, id))}
      />

      <section className="sheet k dk">
        <div className="in evs">
          {eventsList.length === 0 && <p className="empty">No events listed yet.</p>}
          {eventsList.map((ev, i) => {
            const image = ev.logo || ev.coverImage || fallbackLogo
            return (
              <Reveal as="article" className="evc" key={eventKey(ev)} delay={i % 2}>
                <div className="im">
                  {image ? (
                    <img src={sized(image, 1200)} alt={`${ev.title} logo`} />
                  ) : (
                    <span className="ini" aria-hidden="true">
                      {(ev.title || 'EV').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  {metaLine(ev) && <p className="meta">{metaLine(ev)}</p>}
                  <h2>{ev.title}</h2>
                  <div className="acts">
                    <Button to={eventPath(ev)}>View details</Button>
                    <button type="button" className="btn o" onClick={() => setSelectedEvent(ev)}>
                      Know more
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {selectedEvent && (
        <Modal
          id="more"
          labelledBy="event-popup-title"
          closeLabel="Close event details"
          onClose={() => setSelectedEvent(null)}
        >
          <div className="popx">
            {popupImage && <img src={sized(popupImage, 1200)} alt={`${selectedEvent.title} cover`} />}
            <div>
              {metaLine(selectedEvent) && <p className="meta">{metaLine(selectedEvent)}</p>}
              <h2 id="event-popup-title">{selectedEvent.title}</h2>
              <p>
                {selectedEvent.description ||
                  (selectedEvent.metaTags?.length ? selectedEvent.metaTags.join(' · ') : 'Details coming soon.')}
              </p>
              <div className="acts">
                <Button to={eventPath(selectedEvent)}>View all posters</Button>
                {selectedEvent.link && (
                  <Button outline to={selectedEvent.link}>
                    Register / Details
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
