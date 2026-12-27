import React, { useEffect, useState } from 'react'

// Covers the page until the content has arrived, and for at least one second
export default function Preloader({ ready, onOpen }) {
  const [waited, setWaited] = useState(false)
  const [gone, setGone] = useState(false)
  const open = ready && waited

  useEffect(() => {
    const timer = setTimeout(() => setWaited(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    onOpen()
    const timer = setTimeout(() => setGone(true), 900)
    return () => clearTimeout(timer)
  }, [open, onOpen])

  if (gone) return null

  return (
    <div id="load" className={open ? 'up' : undefined} aria-hidden="true">
      <div>
        <img src="/assets/img/logo-trim.png" alt="" />
        <i></i>
        <span>Loading the legacy</span>
      </div>
    </div>
  )
}
