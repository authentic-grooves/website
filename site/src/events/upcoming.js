// Which events are upcoming, and how their start times read, always in Denver time.
// The company is in Denver and builds run on UTC, so a date compared in UTC would retire an evening show at 5 pm.
// An event is upcoming through the whole of its start day in Denver, judged when the site is built. That is the
// maintainer's decision of 22 December 2026 for increment 1 of docs/epics/0001-first-version/delivery-plan.md,
// applying docs/design.md, "What editors fill in": "the date decides whether it is upcoming or past".
const DENVER = 'America/Denver';

const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: DENVER, year: 'numeric', month: '2-digit', day: '2-digit' });
const dateText = new Intl.DateTimeFormat('en-US', {
  timeZone: DENVER,
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});
const timeParts = new Intl.DateTimeFormat('en-US', { timeZone: DENVER, hour: 'numeric', minute: '2-digit', hour12: true });
const isoParts = new Intl.DateTimeFormat('en-US', {
  timeZone: DENVER,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
  timeZoneName: 'longOffset',
});

const partsOf = (format, instant) =>
  Object.fromEntries(format.formatToParts(new Date(instant)).map(({ type, value }) => [type, value]));

// The calendar day in Denver, as YYYY-MM-DD, which sorts and compares as text.
export function denverDay(instant) {
  return dayFormat.format(new Date(instant));
}

// For example "Saturday, January 9, 2027, 7:00 pm".
export function denverDateTimeText(instant) {
  const { hour, minute, dayPeriod } = partsOf(timeParts, instant);
  return `${dateText.format(new Date(instant))}, ${hour}:${minute} ${dayPeriod.toLowerCase()}`;
}

// For example "2027-01-09T19:00:00-07:00", for a <time> element's datetime attribute.
export function denverIsoDateTime(instant) {
  const p = partsOf(isoParts, instant);
  const offset = p.timeZoneName === 'GMT' ? '+00:00' : p.timeZoneName.replace('GMT', '');
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${offset}`;
}

export function isUpcoming(event, now) {
  return denverDay(event.start) >= denverDay(now);
}

export function upcomingEvents(events, now) {
  return events
    .filter((event) => isUpcoming(event, now))
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
