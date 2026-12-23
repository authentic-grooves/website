// The Event form's own checks, as Sanity custom validators: each returns true when the value is fine, or the message
// the editor sees (https://www.sanity.io/docs/studio/validation, "Custom validation").

// Lowercase letters, numbers and single hyphens, which is what Generate makes from the title.
const WEB_ADDRESS = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// An empty web address is left to the required rule, which has its own message.
export function checkWebAddress(slug) {
  return !slug?.current || WEB_ADDRESS.test(slug.current)
    ? true
    : 'Use only lowercase letters, numbers and hyphens. Clicking Generate fixes this.';
}

// Alt text is required whenever there is an image (docs/design.md, "What counts as working"). The parent is the flyer
// field, which has an asset once an image is uploaded.
export function checkFlyerDescription(alt, context) {
  return !context?.parent?.asset || alt?.trim() ? true : 'Describe the flyer for people who cannot see it.';
}
