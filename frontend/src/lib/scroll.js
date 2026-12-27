import { useLayoutEffect, useRef } from 'react'
import Lenis from 'lenis'

export const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const mix = (a, b, t) => a + (b - a) * t
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// How far a tall section has scrolled through the window, 0 to 1
export const progress = (el) => {
  const r = el.getBoundingClientRect()
  return clamp(-r.top / Math.max(1, r.height - window.innerHeight))
}

let lenis = null
let locks = 0
const listeners = new Set()
const run = () => listeners.forEach((fn) => fn())

// Called once by App
export function startScroll() {
  window.addEventListener('scroll', run, { passive: true })
  window.addEventListener('resize', run)
  const resize = new ResizeObserver(run)
  resize.observe(document.body)

  let frame = 0
  if (!calm) {
    lenis = new Lenis({ lerp: 0.11 })
    const loop = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
  }

  return () => {
    window.removeEventListener('scroll', run)
    window.removeEventListener('resize', run)
    resize.disconnect()
    cancelAnimationFrame(frame)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToY(y, { immediate = false } = {}) {
  if (!lenis) return window.scrollTo(0, y)
  lenis.resize()
  lenis.scrollTo(y, immediate ? { immediate: true, force: true } : { duration: 1.1 })
}

// Hold the page still while a dialog is open. Returns the release function.
export function lockScroll() {
  locks += 1
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  return () => {
    locks -= 1
    if (locks > 0) return
    lenis?.start()
    document.documentElement.style.overflow = ''
  }
}

// Runs `fn` on scroll, on resize and after every render of the component
export function useScrollFrame(fn) {
  const latest = useRef(fn)
  latest.current = fn
  useLayoutEffect(() => {
    const listener = () => latest.current()
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, [])
  useLayoutEffect(() => {
    latest.current()
  })
}
