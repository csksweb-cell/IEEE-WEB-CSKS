import React from 'react'

export default function Stats({ statistics }) {
  const items = [
    { key: 'studentBranches', label: 'No. of Student Branches', value: statistics?.studentBranches },
    { key: 'members', label: 'No. of Members', value: statistics?.members },
    { key: 'programsConducted', label: 'Programs Conducted', value: statistics?.programsConducted },
    { key: 'teamMembers', label: 'Team Members', value: statistics?.teamMembers },
  ].filter((item) => item.value !== null && item.value !== undefined && String(item.value).trim() !== '')

  if (items.length === 0) return null

  return (
    <dl className="in" style={{ '--n': items.length }}>
      {items.map((item) => (
        <div key={item.key}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
