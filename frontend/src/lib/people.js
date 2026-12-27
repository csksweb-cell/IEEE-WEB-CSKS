export const TEAM_GROUPS = [
  { key: 'execom', title: 'Professional Execom' },
  { key: 'student', title: 'Student Leadership Team' },
  { key: 'gsac', title: 'Graduate Student Activities Committee' },
]

export const stripHonorific = (name = '') => name.replace(/^(dr|prof|mr|ms|mrs)\.?\s+/i, '').trim()

export const getInitials = (name = '') => {
  const words = stripHonorific(name).split(/\s+/)
  return ((words[0]?.[0] || '') + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase()
}

export function groupMembers(members) {
  const grouped = { execom: [], student: [], gsac: [] }
  ;(members ?? []).forEach((m) => {
    grouped[m.category === 'gsac' || m.category === 'student' ? m.category : 'execom'].push(m)
  })
  return grouped
}

// One entry per person for the poster. Someone listed in two groups keeps both roles.
export function getCast(members) {
  const grouped = groupMembers(members)
  const people = new Map()
  TEAM_GROUPS.forEach(({ key: group }) => {
    grouped[group].forEach((m) => {
      if (!m.photo) return
      const id = stripHonorific(m.name).toLowerCase()
      const role = [m.role, group === 'gsac' && 'GSAC'].filter(Boolean).join(', ')
      const known = people.get(id)
      if (!known) people.set(id, { key: m._id || id, name: m.name, photo: m.photo, roles: role ? [role] : [] })
      else if (role && !known.roles.includes(role)) known.roles.push(role)
    })
  })
  return [...people.values()]
}
