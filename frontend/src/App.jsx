import React, { useRef, useState } from 'react'
import { useSiteContent } from './hooks/useSiteContent'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import MoreAboutModal from './components/MoreAboutModal'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Pillars from './components/Pillars'
import CommunityCta from './components/CommunityCta'
import Footer from './components/Footer'
import AboutPage from './components/AboutPage'
import EventsPage from './components/EventsPage'
import GallerySection from './components/GallerySection'
import TeamPage from './components/TeamPage'

export default function App() {
  const { data, status, source } = useSiteContent()
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [moreAboutOpen, setMoreAboutOpen] = useState(false)
  const [activePage, setActivePage] = useState('home')
  const moreAboutBtnRef = useRef(null)

  const handleNavigate = (page) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const settings = data?.settings ?? null
  const hero = data?.hero ?? null
  const storyChapters = data?.storyChapters ?? null
  const galleryItems = data?.galleryItems ?? null
  const pillars = data?.pillars ?? null
  const stats = data?.stats ?? null
  const events = data?.events ?? null
  const teamMembers = data?.teamMembers ?? null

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
            <EventsPage settings={settings} />
          ) : activePage === 'gallery' ? (
            <GallerySection items={galleryItems} />
          ) : activePage === 'team' ? (
            <TeamPage members={teamMembers} />
          ) : (
            <>
              <Hero hero={hero} galleryItems={galleryItems} />
              <section className="section ongoing-section">
                <div className="wrap">
                  <div className="ongoing-card">
                    <span className="eyebrow">Ongoing Events</span>
                    <div className="ongoing-row">
                      <h2 className="ongoing-title">AKCSSC</h2>
                      <a
                        href={settings?.membershipUrl || '#community'}
                        target={settings?.membershipUrl ? '_blank' : undefined}
                        rel={settings?.membershipUrl ? 'noreferrer' : undefined}
                        className="btn btn-primary ongoing-btn"
                      >
                        Register
                      </a>
                    </div>
                  </div>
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
