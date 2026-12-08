import React, { useEffect, useState } from 'react'

export default function AboutPage({ storyChapters, settings }) {
  const images = (storyChapters || [])
    .map((ch) => ({
      src: ch.image,
      alt: ch.imageAlt || ch.titlePrefix || 'IEEE CS Kerala Chapter milestone',
    }))
    .filter((item) => Boolean(item.src))

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length)
    }, 3500)

    return () => clearInterval(timer)
  }, [images.length])

  return (
    <section className="section about-page">
      <div className="about-bg-watermark" aria-hidden="true">
        <img src="/about-bg-logo.png" alt="" />
      </div>

      <div className="wrap about-page-inner">
        <h2 className="about-page-heading">
          IEEE Computer Society Kerala Chapter
        </h2>

        {images.length > 0 && (
          <div className="about-carousel">
            {images.map((item, idx) => (
              <img
                key={item.src + idx}
                src={item.src}
                alt={item.alt}
                className={`about-carousel-slide${idx === activeIndex ? ' is-active' : ''}`}
                loading="eager"
              />
            ))}
          </div>
        )}

        <p className="about-page-text">
          The IEEE Computer Society Kerala Chapter is committed to advancing computing knowledge and professional growth across the state. We work with students, academics and industry professionals to create opportunities for learning, innovation and leadership through technical talks, workshops, competitions and community programmes. Guided by IEEE's mission of advancing technology for the benefit of humanity, we strive to build an open and inclusive community where every member can learn, contribute and grow. We invite students, professionals, institutions and industry partners to join us in shaping the future of computing in Kerala.
        </p>

        <a
          href={settings?.membershipUrl || '#community'}
          target={settings?.membershipUrl ? '_blank' : undefined}
          rel={settings?.membershipUrl ? 'noreferrer' : undefined}
          className="btn btn-primary"
        >
          Join Us
        </a>
      </div>
    </section>
  )
}
