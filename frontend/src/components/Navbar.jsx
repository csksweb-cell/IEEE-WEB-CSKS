import React from 'react'
import { motion } from "framer-motion";
export default function Navbar({ settings, activePage, onNavigate, onOpenMoreAbout, moreAboutBtnRef }) {
  const logoSrc = settings?.logoRound

  return (
    <header className="nav-header">
      <div className="wrap">

          <nav className="nav-links" aria-label="Primary navigation">
            <a
              href="#top"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('home')
                }
              }}
              aria-current={activePage === 'home' ? 'page' : undefined}
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('about')
                }
              }}
              aria-current={activePage === 'about' ? 'page' : undefined}
            >
              About Us
            </a>
            <a
              href="#events"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('events')
                }
              }}
              aria-current={activePage === 'events' ? 'page' : undefined}
            >
              Events
            </a>
            <a
              href="#gallery"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('gallery')
                }
              }}
              aria-current={activePage === 'gallery' ? 'page' : undefined}
            >
              Gallery
            </a>
            <a
              href="#team"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('team')
                }
              }}
              aria-current={activePage === 'team' ? 'page' : undefined}
            >
              Team
            </a>
            <a href="#community">Connect</a>
          </nav>

        </div>
    </header>
  )
}
