import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSiteContent } from './hooks/useSiteContent'
import { NAV_ITEMS } from './lib/site'
import { NavigateContext, eventKey, parsePath } from './lib/router'
import { calm, scrollToY, startScroll } from './lib/scroll'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import MobileMenu from './components/MobileMenu'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import OngoingEvents from './components/OngoingEvents'
import Pillars from './components/Pillars'
import GalleryRail from './components/GalleryRail'
import Support from './components/Support'
import CommunityCta from './components/CommunityCta'
import Footer from './components/Footer'
import AboutPage from './components/AboutPage'
import EventsPage from './components/EventsPage'
import EventDetailPage from './components/EventDetailPage'
import GallerySection from './components/GallerySection'
import TeamPage from './components/TeamPage'
import OngoingEventsPage from './components/OngoingEventsPage'
import ConnectPage from './components/ConnectPage'
import { Reveal } from './components/ui'

const currentRoute = () => parsePath(window.location.pathname)

export default function App() {
  const { data, status, source } = useSiteContent()
  const [opened, setOpened] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [route, setRoute] = useState(currentRoute)
  const [curtain, setCurtain] = useState('')
  const timers = useRef([])
  const mainRef = useRef(null)
  const firstRoute = useRef(route)
  const loading = status === 'loading'

  const handleOpen = useCallback(() => setOpened(true), [])

  useEffect(() => startScroll(), [])

  // Bring up the page for the current address, behind the black curtain
  const showCurrent = useCallback(() => {
    timers.current.forEach(clearTimeout)
    if (calm) {
      setRoute(currentRoute())
      return
    }
    setCurtain('a')
    timers.current = [
      setTimeout(() => {
        setRoute(currentRoute())
        setCurtain('b')
      }, 470),
      setTimeout(() => setCurtain(''), 1090),
    ]
  }, [])

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.addEventListener('popstate', showCurrent)
    return () => {
      window.removeEventListener('popstate', showCurrent)
      timers.current.forEach(clearTimeout)
    }
  }, [showCurrent])

  const navigate = useCallback(
    (path) => {
      if (path === window.location.pathname) {
        scrollToY(0)
        return
      }
      window.history.pushState(null, '', path)
      showCurrent()
    },
    [showCurrent]
  )

  useLayoutEffect(() => {
    if (route === firstRoute.current) return
    scrollToY(0, { immediate: true })
    mainRef.current?.focus({ preventScroll: true })
  }, [route])

  const settings = data?.settings ?? null
  const hero = data?.hero ?? null
  const homeStatistics = data?.homeStatistics ?? null
  const ongoingEvents = data?.ongoingEvents ?? null
  const storyChapters = data?.storyChapters ?? null
  const galleryItems = data?.galleryItems ?? null
  const pillars = data?.pillars ?? null
  const events = data?.events ?? null
  const teamMembers = data?.teamMembers ?? null
  const selectedEvent = (events || []).find((ev) => eventKey(ev) === route.eventId) || null
  const ongoingList =
    Array.isArray(ongoingEvents) && ongoingEvents.length > 0
      ? ongoingEvents
      : [
          {
            _id: 'fallback-ongoing',
            title: 'AKCSSC',
            buttonText: 'Register',
            registrationLink: settings?.membershipUrl || null,
          },
        ]

  const siteName = settings?.title || 'IEEE Computer Society Kerala Chapter'
  const pageName =
    route.page === 'event-detail'
      ? selectedEvent?.title
      : route.page === 'ongoing'
        ? 'Ongoing Events'
        : NAV_ITEMS.find((item) => item.id === route.page && item.id !== 'home')?.label

  useEffect(() => {
    document.title = pageName ? `${pageName.trim()} | ${siteName}` : siteName
  }, [pageName, siteName])

  useEffect(() => {
    if (!settings?.description) return
    document.querySelector('meta[name="description"]')?.setAttribute('content', settings.description)
  }, [settings?.description])

  const renderPage = () => {
    if (status === 'error' && route.page !== 'connect') {
      return (
        <section className="stage full">
          <div className="tx">
            <h1 className="long">The page could not load.</h1>
            <p>Check your connection, then try again.</p>
            <button type="button" className="btn o" style={{ marginTop: 28 }} onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        </section>
      )
    }

    switch (route.page) {
      case 'about':
        return (
          <AboutPage
            storyChapters={storyChapters}
            settings={settings}
            galleryItems={galleryItems}
            teamMembers={teamMembers}
          />
        )
      case 'events':
        return <EventsPage events={events} settings={settings} galleryItems={galleryItems} />
      case 'event-detail':
        return <EventDetailPage key={route.eventId} event={selectedEvent} />
      case 'gallery':
        return <GallerySection items={galleryItems} />
      case 'team':
        return <TeamPage members={teamMembers} />
      case 'ongoing':
        return <OngoingEventsPage ongoingEvents={ongoingList} settings={settings} galleryItems={galleryItems} />
      case 'connect':
        return <ConnectPage settings={settings} galleryItems={galleryItems} />
      default:
        return (
          <>
            <Hero
              hero={hero}
              galleryItems={galleryItems}
              ongoingEvents={ongoingList}
              statistics={homeStatistics}
            />
            <MarqueeStrip keywords={hero?.marqueeKeywords} />
            <section className="sheet k dk flush">
              <div className="in">
                <Reveal className="hd">
                  <h2>Ongoing Events</h2>
                  <span className="live">Live</span>
                </Reveal>
                <OngoingEvents ongoingEvents={ongoingList} settings={settings} />
              </div>
            </section>
            <Pillars pillars={pillars} galleryItems={galleryItems} />
            <GalleryRail items={galleryItems} />
            <Support galleryItems={galleryItems} />
            <CommunityCta settings={settings} />
          </>
        )
    }
  }

  return (
    <NavigateContext.Provider value={navigate}>
      <Preloader ready={!loading} onOpen={handleOpen} />
      <div id="curtain" className={curtain || undefined} aria-hidden="true"></div>

      {!loading && (
        <div
          className={opened ? 'site-wrapper is-open' : 'site-wrapper'}
          data-content-status={status}
          data-content-source={source ?? 'none'}
        >
          <Navbar settings={settings} activePage={route.page} onOpenMenu={() => setMenuOpen(true)} />
          {menuOpen && <MobileMenu activePage={route.page} onClose={() => setMenuOpen(false)} />}
          <main ref={mainRef} tabIndex={-1}>
            {renderPage()}
          </main>
          <Footer settings={settings} activePage={route.page} />
        </div>
      )}
    </NavigateContext.Provider>
  )
}
