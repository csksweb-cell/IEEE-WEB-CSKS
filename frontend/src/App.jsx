import React, { useEffect, useRef, useState } from 'react'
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
import OngoingEventsPage from './components/OngoingEventsPage'

export default function App() {
  const { data, status, source } = useSiteContent()
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [moreAboutOpen, setMoreAboutOpen] = useState(false)
  const [activePage, setActivePage] = useState('home')
  const [selectedEventId, setSelectedEventId] = useState(null)
  const [eventReturnPage, setEventReturnPage] = useState('home')
  const moreAboutBtnRef = useRef(null)

  useEffect(() => {
    window.history.replaceState({ page: 'home' }, '')

    const onPopState = (e) => {
      const nextPage = e.state?.page || 'home'
      setActivePage(nextPage)
      if (e.state?.eventId !== undefined) {
        setSelectedEventId(e.state.eventId)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleNavigate = (page) => {
    if (page !== activePage) {
      window.history.pushState({ page }, '')
    }
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewEventDetails = (eventObj, fromPage = activePage) => {
    const evId = eventObj?._id || eventObj?.title || null
    setEventReturnPage(fromPage === 'event-detail' ? eventReturnPage : fromPage)
    setSelectedEventId(evId)
    window.history.pushState({ page: 'event-detail', eventId: evId }, '')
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
          ) : activePage === 'ongoing' ? (
            <OngoingEventsPage ongoingEvents={ongoingList} settings={settings} />
          ) : (
            <>
              <Hero hero={hero} galleryItems={galleryItems} />
              <Stats statistics={homeStatistics} />
              <section className="section ongoing-section">
                <div className="wrap">
                  <button
                    type="button"
                    className="btn btn-primary ongoing-long-btn"
                    onClick={() => handleNavigate('ongoing')}
                  >
                    <span className="ongoing-long-left">
                      <span>Ongoing Events</span>
                    </span>
                    <span className="ongoing-live-badge" aria-hidden="true">
                      <span className="ongoing-pulse-dot"></span>
                      <span>Live</span>
                    </span>
                  </button>
                </div>
              </section>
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
