export default {
  name: 'ongoingEvent',
  title: 'Ongoing Events',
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
      title: 'Event Heading Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    },
    {
      name: 'poster',
      title: 'Poster Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'buttonText',
      title: 'Register Button Text',
      type: 'string',
      initialValue: 'Register',
    },
    {
      name: 'registrationLink',
      title: 'Register Button Link',
      type: 'url',
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
    },
  ],
}
