import React, { createContext, useContext } from 'react'

const PAGES = ['about', 'events', 'ongoing', 'gallery', 'team', 'connect']

// "/" | "/about" | "/events/<Sanity _id>" ...
export function parsePath(pathname) {
  const [page, id] = pathname.split('/').filter(Boolean)
  if (page === 'events' && id) {
    try {
      return { page: 'event-detail', eventId: decodeURIComponent(id) }
    } catch {
      return { page: 'event-detail', eventId: id }
    }
  }
  return { page: PAGES.includes(page) ? page : 'home', eventId: null }
}

export const eventKey = (event) => event?._id || event?.title || ''
export const eventPath = (event) => `/events/${encodeURIComponent(eventKey(event))}`

export const isExternal = (href) => /^(https?:|mailto:|tel:)/i.test(href || '')

// The hero link fields in Sanity hold section names such as "#story" from the earlier layout
const SECTIONS = {
  top: '/', home: '/', work: '/', story: '/about', about: '/about', events: '/events', ongoing: '/ongoing',
  gallery: '/gallery', team: '/team', community: '/connect', connect: '/connect',
}

export function resolveLink(link, fallback = '/') {
  const value = (link || '').trim()
  if (isExternal(value)) return value
  return SECTIONS[value.replace(/^[#/]+/, '').toLowerCase()] ?? fallback
}

export const NavigateContext = createContext(() => {})
export const useNavigate = () => useContext(NavigateContext)

export function Link({ to, onClick, children, ...rest }) {
  const navigate = useNavigate()
  if (isExternal(to)) {
    return (
      <a href={to} target="_blank" rel="noreferrer" onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
