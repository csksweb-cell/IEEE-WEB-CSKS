import React from 'react'
import { motion } from 'framer-motion'

export default function Hero({ hero, galleryItems }) {

  if (!hero && (!galleryItems || galleryItems.length === 0)) return null

  const slides = galleryItems && galleryItems.length > 0
    ? [...galleryItems, ...galleryItems]
    : []

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="hero" id="top">

      {slides.length > 0 && (
        <div className="hero-track-wrap">
          <div className="hero-track">
            {slides.map((slide, i) => {
              const imgSrc = slide.image
              if (!imgSrc) return null
              return (
                <div key={i} className="hero-slide">
                  <img src={imgSrc} alt={slide.title ?? ''} loading="eager" />
                  {slide.category && <span className="slide-tag">{slide.category}</span>}
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="hero-scrim" aria-hidden="true"></div>

      <div className="wrap">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {(hero?.titleLine1 || hero?.titleAccent || hero?.titleLine2) && (
            <motion.h1 variants={childVariants}>
              {hero.titleLine1 && <span>{hero.titleLine1} </span>}
              {hero.titleAccent && <span className="accent">{hero.titleAccent} </span>}
              {hero.titleLine2 && <span>{hero.titleLine2}</span>}
            </motion.h1>
          )}

          {hero?.subtitle && (
            <motion.p variants={childVariants} className="hero-sub">
              {hero.subtitle}
            </motion.p>
          )}

        </motion.div>
      </div>
    </section>
  )
}
