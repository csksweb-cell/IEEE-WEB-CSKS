import React from 'react'
import { NAV_ITEMS } from '../lib/site'
import { Link } from '../lib/router'
import { Modal } from './ui'

export default function MobileMenu({ activePage, onClose }) {
  return (
    <Modal id="menu" labelledBy="menu-title" closeLabel="Close navigation menu" onClose={onClose}>
      <h2 id="menu-title">Menu</h2>
      <nav id="mnav" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item, j) => (
          <Link
            key={item.id}
            to={item.path}
            style={{ '--j': j }}
            aria-current={activePage === item.id ? 'page' : undefined}
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </Modal>
  )
}
