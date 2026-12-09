import React, { useRef, useState } from 'react'
import { useSiteContent } from './hooks/useSiteContent'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import MoreAboutModal from './components/MoreAboutModal'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Pillars from './components/Pillars'
import Stats from './components/Stats'
import CommunityCta from './components/CommunityCta'
import Footer from './components/Footer'
import AboutPage from './components/AboutPage'
import EventsPage from './components/EventsPage'
import EventDetailPage from './components/EventDetailPage'
import GallerySection from './components/GallerySection'
import TeamPage from './components/TeamPage'

export default function App() {
  const { data, status, source } = useSiteContent()
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [moreAboutOpen, setMoreAboutOpen] = useState(false)
  const [activePage, setActivePage] = useState('home')
  const [selectedEventId, setSelectedEventId] = useState(null)
  const [eventReturnPage, setEventReturnPage] = useState('home')
  const moreAboutBtnRef = useRef(null)

  const handleNavigate = (page) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewEventDetails = (eventObj, fromPage = activePage) => {
    setEventReturnPage(fromPage === 'event-detail' ? eventReturnPage : fromPage)
    setSelectedEventId(eventObj?._id || eventObj?.title || null)
    setActivePage('event-detail')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const settings = data?.settings ?? null
  const hero = data?.hero ?? null
  const homeStatistics = data?.homeStatistics ?? null
  const ongoingEvents = data?.ongoingEvents ?? null
  const storyChapters = data?.storyChapters ?? null
  const galleryItems = data?.galleryItems ?? null
  const pillars = data?.pillars ?? null
  const stats = data?.stats ?? null
  const events = data?.events ?? null
  const teamMembers = data?.teamMembers ?? null
  const selectedEvent =
    (events || []).find((ev) => (ev._id || ev.title) === selectedEventId) || null
  const ongoingList =
    Array.isArray(ongoingEvents) && ongoingEvents.length > 0
      ? ongoingEvents
      : [
          {
            _id: 'fallback-ongoing',
            title: 'AKCSSC',
            buttonText: 'Register',
            registrationLink: settings?.membershipUrl || '#community',
          },
        ]

  return (
    <>

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <div
        className="site-wrapper"
        data-content-status={status}
        data-content-source={source ?? 'none'}
      >
        <Navbar
          settings={settings}
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenMoreAbout={() => setMoreAboutOpen(true)}
          moreAboutBtnRef={moreAboutBtnRef}
        />

        <MoreAboutModal
          isOpen={moreAboutOpen}
          onClose={() => setMoreAboutOpen(false)}
          returnFocusRef={moreAboutBtnRef}
          activePage={activePage}
          onNavigate={handleNavigate}
        />

        <main>
          <MarqueeStrip keywords={hero?.marqueeKeywords} />
          {activePage === 'about' ? (
            <AboutPage storyChapters={storyChapters} settings={settings} />
          ) : activePage === 'events' ? (
            <EventsPage
              events={events}
              settings={settings}
              onViewDetails={(ev) => handleViewEventDetails(ev, 'events')}
            />
          ) : activePage === 'event-detail' ? (
            <EventDetailPage
              event={selectedEvent}
              onBack={() => handleNavigate(eventReturnPage)}
              backLabel={eventReturnPage === 'home' ? 'Back to Home' : 'Back to Events'}
            />
          ) : activePage === 'gallery' ? (
            <GallerySection items={galleryItems} />
          ) : activePage === 'team' ? (
            <TeamPage members={teamMembers} />
          ) : (
            <>
              <Hero hero={hero} galleryItems={galleryItems} />
              <Stats statistics={homeStatistics} />
              <section className="section ongoing-section">
                <div className="wrap">
                  <div className="ongoing-card">
                    <div className="ongoing-list">
                      {ongoingList.map((item, idx) => {
                        const href = item.registrationLink || settings?.membershipUrl || '#community'
                        const isExternal = /^https?:\/\//i.test(href)

                        return (
                          <div key={item._id || item.title} className="ongoing-row">
                            <div className="ongoing-left">
                              {idx === 0 && <span className="eyebrow">Ongoing Events</span>}
                              <div className="ongoing-main">
                                <div className="ongoing-info">
                                  <h2 className="ongoing-title">{item.title}</h2>
                                  {item.subtitle && <p className="ongoing-sub">{item.subtitle}</p>}
                                </div>
                                <a
                                  href={href}
                                  target={isExternal ? '_blank' : undefined}
                                  rel={isExternal ? 'noreferrer' : undefined}
                                  className="btn btn-primary ongoing-btn"
                                >
                                  {item.buttonText || 'Register'}
                                </a>
                              </div>
                            </div>
                            {item.poster && (
                              <img
                                src={item.poster}
                                alt={`${item.title} poster`}
                                className="ongoing-poster"
                                loading="lazy"
                              />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </section>
              <EventsPage
                events={events}
                settings={settings}
                onViewDetails={(ev) => handleViewEventDetails(ev, 'home')}
                isHome
              />
              <Pillars pillars={pillars} />
              <CommunityCta settings={settings} />
            </>
          )}
        </main>

        <Footer settings={settings} />
      </div>
    </>
  )
}
