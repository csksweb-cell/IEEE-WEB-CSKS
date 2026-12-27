// Fixed text and links that have no field in Sanity.
// Everything editable in the Studio comes in through useSiteContent instead.

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'events', label: 'Events', path: '/events' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'team', label: 'Team', path: '/team' },
  { id: 'connect', label: 'Connect', path: '/connect' },
]

export const CONTACT = {
  place: 'Kerala, India',
  phone: '+91 7736006961',
  email: 'ieeecs.ks@gmail.com',
  whatsapp: 'https://whatsapp.com/channel/0029VaKFZ0e0bIdpmuDApI2t',
}

export const SESSION_URL = 'https://tinyurl.com/MD-Sessions-2026'

export const RELATED_LINKS = [
  { label: 'IEEE', url: 'https://www.ieee.org/' },
  { label: 'IEEE Kerala Section', url: 'https://ieeekerala.org/' },
  { label: 'IEEE Computer Society', url: 'https://www.computer.org/' },
]

// `photo` is the _id of a galleryItem document
export const SUPPORT = [
  {
    title: 'Student Branches',
    text: 'There is probably an IEEE branch near your campus, and it is your way in to professionals close by.',
    photo: 'gal-06',
  },
  {
    title: 'Funds & Awards',
    text: 'Grants, scholarships and awards that back student projects, research and leadership.',
    photo: 'gal-05',
  },
  {
    title: 'Events',
    text: 'Workshops, hackathons and seminars where students work beside experts and peers.',
    photo: 'gal-01',
  },
  {
    title: 'Mentoring Support',
    text: 'Career advice and skill building from working professionals and academics.',
    photo: 'gal-02',
  },
]

export const AWARDS = [
  { year: '2018', title: 'Outstanding Chapter Award', by: 'IEEE Computer Society, Global' },
  { year: '2022', title: 'Early Career Professionals Engagement', by: 'Outstanding Chapter Award Program' },
]

export const TEAMS = [
  {
    title: 'Professional Execom',
    text: 'Experienced professionals who set the direction of the chapter and guide every initiative it takes on.',
  },
  {
    title: 'Student Leadership Team',
    text: 'The link between the chapter and its student activities. They support branches and make sure each one has the resources it needs.',
  },
  {
    title: 'Graduate Student Activities Committee',
    text: 'Helps graduate students and early career members grow, both academically and professionally.',
  },
  {
    title: 'Volunteer Team',
    text: 'Design, content, video and documentation teams who, with the event coordinators, keep the chapter running.',
  },
]

// Photos are matched by name against the teamMember documents
export const LEGACY = [
  {
    title: 'Chairs',
    people: [
      ['Prof. Sarju S', '2025-2026'],
      ['Dr. Deepthi Sasidharan', '2024-2025'],
      ['Dr. Vishnukumar S', '2022-2023'],
      ['Mr. Srinivasan Ravindran', '2020-2021'],
      ['Mr. Senthilkumar KB', '2018-2019'],
    ],
  },
  {
    title: 'Student Representatives',
    people: [
      ['Sreehari S', '2026'],
      ['Nathan Jose V', '2025'],
      ['Devanarayanan S V', '2024'],
      ['Chethana Raj T', '2023'],
      ['Gokul C M', '2022'],
    ],
  },
]

export const ABOUT_TEXT =
  "The IEEE Computer Society Kerala Chapter is committed to advancing computing knowledge and professional growth across the state. We work with students, academics and industry professionals to create opportunities for learning, innovation and leadership through technical talks, workshops, competitions and community programmes. Guided by IEEE's mission of advancing technology for the benefit of humanity, we strive to build an open and inclusive community where every member can learn, contribute and grow. We invite students, professionals, institutions and industry partners to join us in shaping the future of computing in Kerala."
