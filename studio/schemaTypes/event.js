// The Event form. Increment 1 asks for the fields in docs/epics/0001-first-version/delivery-plan.md, increment 1,
// "Delivers", a subset of docs/design.md, "What editors fill in". Titles and help text are written for editors who are
// not web developers: the content lead's first event is meant to take under fifteen minutes, unaided.
import { defineArrayMember, defineField, defineType } from 'sanity';

const DENVER = 'America/Denver';

// Lowercase letters, numbers and single hyphens, which is what Generate makes from the title.
const WEB_ADDRESS = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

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
      description: 'The name of the event, as people will see it on the website.',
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
      validation: (rule) =>
        rule
          .required()
          .error('Click Generate to make the web address.')
          .custom((slug) =>
            !slug?.current || WEB_ADDRESS.test(slug.current)
              ? true
              : 'Use only lowercase letters, numbers and hyphens. Clicking Generate fixes this.',
          ),
    }),
    defineField({
      name: 'start',
      title: 'Start date and time',
      description: 'When the event starts, in Denver time.',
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
      // "Editing").
      description:
        'What the event is about. You can paste from Word: headings, bold, italics, lists and links stay, and ' +
        'fonts and sizes are dropped.',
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
                    description: 'A web address starting https://, or an email address starting mailto:',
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
          validation: (rule) =>
            rule.custom((alt, context) =>
              !context.parent?.asset || alt?.trim() ? true : 'Describe the flyer for people who cannot see it.',
            ),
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
