// Reads published events from Sanity at build time.
// The build reads published content only and holds no token (delivery plan, standing constraints), and it skips the
// API CDN's edge cache so a build started by the publish webhook sees what was just published
// (https://github.com/sanity-io/client#readme, "useCdn: set to false to bypass the edge cache").
// The published perspective excludes drafts (same README, "Using perspectives").
// The project ID and dataset are not secret: the dataset is public.
import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: 'lqlc3564',
  dataset: 'production',
  apiVersion: '2026-12-22',
  perspective: 'published',
  useCdn: false,
  withCredentials: false,
});

const EVENTS_QUERY = `*[_type == "event" && defined(slug.current) && defined(start)] {
  title,
  "slug": slug.current,
  start,
  venueName,
  venueAddress,
  description,
  flyer { alt, asset },
  ticketLink
}`;

export function fetchPublishedEvents() {
  return sanityClient.fetch(EVENTS_QUERY);
}
