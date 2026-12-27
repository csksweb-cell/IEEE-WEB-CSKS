import React from 'react'
import { galleryPhoto } from '../lib/media'
import { Stage } from './ui'
import OngoingEvents from './OngoingEvents'

export default function OngoingEventsPage({ ongoingEvents, settings, galleryItems }) {
  return (
    <>
      <Stage
        title="Ongoing Events"
        images={['gal-04', 'gal-07', 'gal-02'].map((id) => galleryPhoto(galleryItems, id))}
      />
      <section className="sheet k dk">
        <div className="in">
          <OngoingEvents ongoingEvents={ongoingEvents} settings={settings} style={{ margin: 0 }} />
        </div>
      </section>
    </>
  )
}
