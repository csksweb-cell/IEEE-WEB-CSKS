import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { sized } from '../lib/media'
import { getInitials } from '../lib/people'
import { Link, isExternal } from '../lib/router'
import { clamp, lockScroll, useScrollFrame } from '../lib/scroll'

const cx = (...names) => names.filter(Boolean).join(' ')

// Pill button. `to` is a path on this site or a full URL.
export function Button({ to, outline = false, children }) {
  const Icon = isExternal(to) ? ArrowUpRight : ArrowRight
  return (
    <Link to={to} className={cx('btn', outline && 'o')}>
      {children}
      {!outline && (
        <i>
          <Icon className="i" aria-hidden="true" />
        </i>
      )}
    </Link>
  )
}

// Fades its content in the first time it enters the window
export function Reveal({ as: Tag = 'div', className, delay = 0, style, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={cx(className, 'rv', shown && 'on')} style={{ '--d': delay, ...style }} {...rest}>
      {children}
    </Tag>
  )
}

// Arch portrait. Shows initials when there is no photo or it fails to load.
export function Portrait({ name, photo }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="face">
      {photo && !failed ? (
        <img src={sized(photo, 500)} alt={name} onError={() => setFailed(true)} />
      ) : (
        getInitials(name)
      )}
    </div>
  )
}

// Full-screen yellow page header with arch photos
export function Stage({ title, long = false, sub, over, images = [], cover = false }) {
  const ref = useRef(null)
  const [portrait, setPortrait] = useState(false)
  const photos = images.filter(Boolean)

  useScrollFrame(() => {
    ref.current.style.setProperty('--s', clamp(window.scrollY / (window.innerHeight * 0.8)))
  })

  return (
    <section className="stage full" ref={ref}>
      <div className="tx">
        {over}
        <h1 className={long ? 'long' : undefined}>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      <div className="arches">
        {photos.map((src, j) => (
          <img
            key={`${src}-${j}`}
            src={src}
            alt=""
            style={{ '--j': j }}
            className={cover && portrait ? 'poster' : undefined}
            onLoad={
              cover
                ? (e) => setPortrait(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)
                : undefined
            }
          />
        ))}
      </div>
    </section>
  )
}

// Native dialog: handles focus, Escape and clicks outside. Mount it to open it.
export function Modal({ id, label, labelledBy, closeLabel, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    return lockScroll()
  }, [])

  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      data-lenis-prevent=""
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
    >
      <button type="button" className="close" aria-label={closeLabel} onClick={() => ref.current.close()}>
        <X className="i" aria-hidden="true" />
      </button>
      {children}
    </dialog>
  )
}

export function Lightbox({ image, onClose }) {
  if (!image) return null
  return (
    <Modal id="light" label="Image preview" closeLabel="Close preview" onClose={onClose}>
      <img src={image.src} alt={image.alt || image.caption || ''} />
      {image.caption && <p>{image.caption}</p>}
    </Modal>
  )
}
