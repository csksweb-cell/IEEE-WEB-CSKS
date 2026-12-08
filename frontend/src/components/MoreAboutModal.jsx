import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'team', label: 'Team' },
  { id: 'connect', label: 'Connect' },
]

export default function MoreAboutModal({
  isOpen,
  onClose,
  returnFocusRef,
  activePage,
  onNavigate,
}) {
  const panelRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const rafId = requestAnimationFrame(() => {
      closeBtnRef.current?.focus()
    })

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === first || !panelRef.current.contains(document.activeElement)) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (document.activeElement === last || !panelRef.current.contains(document.activeElement)) {
            e.preventDefault()
            first.focus()
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
      returnFocusRef?.current?.focus()
    }
  }, [isOpen, onClose, returnFocusRef])

  if (!isOpen) return null

  const handleSelect = (id) => {
    onClose()
    if (id === 'connect') {
      onNavigate('home')
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' })
        }, 50)
      })
      return
    }
    onNavigate(id)
  }

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="presentation"
    >
      <div
        ref={panelRef}
        className="mobile-nav-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-nav-title"
      >
        <div className="mobile-nav-modal-head">
          <h2 id="mobile-nav-title" className="mobile-nav-modal-title">
            Menu
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-nav-modal-list" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-modal-btn${isActive ? ' is-active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
