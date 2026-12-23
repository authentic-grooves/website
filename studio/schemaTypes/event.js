// The Event form. Increment 1 asks for the fields in docs/epics/0001-first-version/delivery-plan.md, increment 1,
// "Delivers", a subset of docs/design.md, "What editors fill in". Titles and help text are written for editors who are
// not web developers: the content lead's first event is meant to take under fifteen minutes, unaided.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { checkFlyerDescription, checkWebAddress } from './rules.js';

const DENVER = 'America/Denver';

const denverDate = new Intl.DateTimeFormat('en-US', {
  timeZone: DENVER,
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

export const eventType = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      // A publish starts a rebuild through Sanity's webhook and a Cloudflare deploy hook, and the event appears "within
      // a few minutes of publishing" (delivery plan, increment 1, "Delivers" and "How you know it worked").
      description:
        'The name of the event, as people will see it on the website. When you click Publish, the website shows ' +
        'your changes within a few minutes.',
      type: 'string',
      validation: (rule) => rule.required().error('Give the event a title.'),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description:
        'The end of the event page\'s web address. Click Generate to make it from the title. Once the event is ' +
        'published, leave it as it is: changing it moves the page, and links people have shared stop working.',
      type: 'slug',
      // Sanity checks that no other event has the same web address (https://www.sanity.io/docs/studio/slug-type).
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required().error('Click Generate to make the web address.').custom(checkWebAddress),
    }),
    defineField({
      name: 'start',
      title: 'Start date and time',
      // An event is upcoming through the whole of its start day in Denver, judged when the site is built
      // (site/src/events/upcoming.js). It comes off at the first build after that day, so the help promises no time.
      description:
        'When the event starts, in Denver time. The website lists the event through the end of that day, then ' +
        'takes it off the next time the website updates.',
      type: 'datetime',
      // The Studio always shows Denver time, and Sanity stores the moment in UTC
      // (https://www.sanity.io/docs/studio/datetime-type, displayTimeZone and allowTimeZoneSwitch).
      options: { displayTimeZone: DENVER, allowTimeZoneSwitch: false, timeFormat: 'h:mm A' },
      validation: (rule) => rule.required().error('Say when the event starts.'),
    }),
    defineField({
      name: 'venueName',
      title: 'Venue',
      description: 'The name of the place, for example the theater or the studio.',
      type: 'string',
      validation: (rule) => rule.required().error('Say where the event is.'),
    }),
    defineField({
      name: 'venueAddress',
      title: 'Venue address',
      description: 'Optional. The street address, so people can find the venue.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      // Pasted text keeps headings, bold, italics, lists and links, and loses fonts and sizes (docs/design.md,
      // "Editing"). The styles below offer three levels of heading.
      description:
        'What the event is about. You can paste from Word: up to three levels of heading, bold, italics, lists ' +
        'and links stay, and fonts and sizes are dropped.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          // Declaring these replaces Sanity's defaults (https://www.sanity.io/docs/studio/block-type). Heading 1 to 3
          // match Word's names, so a pasted heading keeps its level.
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 1', value: 'h1' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
          ],
          lists: [
            { title: 'Bulleted list', value: 'bullet' },
            { title: 'Numbered list', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Web address or email',
                    // Matches the schemes below, which are also the only ones the site turns into links
                    // (site/src/events/description.js).
                    description:
                      'Paste the web address, like https://example.com/tickets. For an email link, type mailto: ' +
                      'and then the address, like mailto:hello@example.com.',
                    type: 'url',
                    validation: (rule) =>
                      rule.required().uri({ scheme: ['http', 'https', 'mailto'] }),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'flyer',
      title: 'Flyer',
      description:
        'Optional. Everything the flyer says must also be in the fields above, because some people cannot see it.',
      type: 'image',
      fields: [
        defineField({
          name: 'alt',
          title: 'Flyer description',
          description: 'Say in a sentence what the flyer shows, for people who cannot see it. Screen readers read this.',
          type: 'string',
          // Alt text is required whenever there is an image (docs/design.md, "What counts as working").
          validation: (rule) => rule.custom(checkFlyerDescription),
        }),
      ],
    }),
    defineField({
      name: 'ticketLink',
      title: 'Ticket link',
      description: 'Optional. The web address where people get tickets. Leave it empty if there is none yet.',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
  ],
  preview: {
    select: { title: 'title', start: 'start', venue: 'venueName' },
    prepare({ title, start, venue }) {
      const when = start ? denverDate.format(new Date(start)) : 'No date yet';
      return { title, subtitle: [when, venue].filter(Boolean).join(' at ') };
    },
  },
});
