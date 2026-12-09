export default {
  name: 'ongoingEvent',
  title: 'Home Page Ongoing Events',
  type: 'document',
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Event Title (e.g. "AKCSSC")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtitle / Date / Venue (optional)',
      type: 'string',
    },
    {
      name: 'poster',
      title: 'Event Poster',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
      initialValue: 'Register',
    },
    {
      name: 'registrationLink',
      title: 'Registration / Action Link',
      type: 'url',
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
    },
  ],
}
