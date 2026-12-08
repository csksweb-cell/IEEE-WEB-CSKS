import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function GallerySection({ items }) {
  const safeItems = items ?? []
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    if (activeCategory === 'All') return

    const stillExists = (items ?? []).some((item) => item.category === activeCategory)
    if (!stillExists) setActiveCategory('All')
  }, [activeCategory, items])

  if (!safeItems.length) return null

  const categories = ['All', ...new Set(safeItems.map((item) => item.category).filter(Boolean))]

  const filteredItems =
    activeCategory === 'All'
      ? safeItems
      : safeItems.filter((item) => item.category === activeCategory)

  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div>
            <h2 className="h-sec" style={{ marginTop: '0.8rem' }}>
              Every story, <em>together</em>.
            </h2>
          </div>
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence>
            {filteredItems.map((item) => {
              const src = item.image
              if (!src) return null

              return (
                <motion.div
                  key={item._id || item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="gallery-card"
                >
                  <img src={src} alt={item.title || ''} loading="lazy" />
                  {item.title && (
                    <div className="gallery-cap">
                      <span>{item.title}</span>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
