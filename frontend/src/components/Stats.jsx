import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

function parseStatValue(raw) {
  const str = String(raw ?? '').trim()
  const match = str.match(/^([\d,]+)(.*)$/)
  if (!match) return { target: null, suffix: '', hasCommas: false, raw: str }

  const numeric = parseInt(match[1].replace(/,/g, ''), 10)
  return {
    target: Number.isNaN(numeric) ? null : numeric,
    suffix: match[2] || '',
    hasCommas: match[1].includes(','),
    raw: str,
  }
}

function CounterItem({ value, label, index = 0 }) {
  const parsed = parseStatValue(value)
  const [displayValue, setDisplayValue] = useState(parsed.target !== null ? 0 : parsed.raw)
  const itemRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    hasAnimated.current = false
    if (parsed.target === null) {
      setDisplayValue(parsed.raw)
      return undefined
    }

    setDisplayValue(0)
    let timer = null
    const end = parsed.target

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let start = 0
          const duration = 1200
          const stepTime = 25
          const totalSteps = duration / stepTime
          const increment = end / totalSteps

          timer = setInterval(() => {
            start += increment
            if (start >= end) {
              setDisplayValue(end)
              clearInterval(timer)
            } else {
              setDisplayValue(Math.floor(start))
            }
          }, stepTime)
        }
      },
      { threshold: 0.2 }
    )

    if (itemRef.current) observer.observe(itemRef.current)
    return () => {
      observer.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [parsed.target, parsed.raw])

  const formattedValue =
    parsed.target !== null && typeof displayValue === 'number'
      ? parsed.hasCommas
        ? displayValue.toLocaleString()
        : displayValue
      : displayValue

  return (
    <motion.div
      ref={itemRef}
      className="stat-item"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="stat-num">
        {formattedValue}
        {parsed.suffix && (
          <span style={{ fontSize: '0.7em', marginLeft: '2px' }}>{parsed.suffix}</span>
        )}
      </div>
      <div className="stat-lbl">{label}</div>
    </motion.div>
  )
}

export default function Stats({ statistics }) {
  const items = [
    { key: 'studentBranches', label: 'No. of Student Branches', value: statistics?.studentBranches },
    { key: 'members', label: 'No. of Members', value: statistics?.members },
    { key: 'programsConducted', label: 'Programs Conducted', value: statistics?.programsConducted },
    { key: 'teamMembers', label: 'Team Members', value: statistics?.teamMembers },
  ].filter((item) => item.value !== null && item.value !== undefined && String(item.value).trim() !== '')

  if (items.length === 0) return null

  return (
    <section className="section" style={{ paddingTop: 0, paddingBottom: 'clamp(1.25rem, 3vw, 2rem)' }}>
      <div className="wrap">
        <div
          className="stats-strip"
          style={
            items.length < 4
              ? { gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }
              : undefined
          }
        >
          {items.map((item, idx) => (
            <CounterItem
              key={item.key}
              value={item.value}
              label={item.label}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
