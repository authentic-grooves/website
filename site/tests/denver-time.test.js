// Events happen in Denver, and builds run on UTC, so every date judgement is made in America/Denver.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { denverDateTimeText, denverIsoDateTime, isUpcoming, upcomingEvents } from '../src/events/upcoming.js';

test('a start time is shown in Denver, in words', () => {
  assert.equal(denverDateTimeText('2027-01-10T02:00:00.000Z'), 'Saturday, January 9, 2027, 7:00 pm');
  assert.equal(denverDateTimeText('2027-07-10T16:05:00.000Z'), 'Saturday, July 10, 2027, 10:05 am');
});

test('a start time carries a full ISO datetime with Denver\'s offset', () => {
  assert.equal(denverIsoDateTime('2027-01-10T02:00:00.000Z'), '2027-01-09T19:00:00-07:00');
  assert.equal(denverIsoDateTime('2027-07-10T16:05:00.000Z'), '2027-07-10T10:05:00-06:00');
});

test('an event stays upcoming through the whole of its start day in Denver', () => {
  const event = { start: '2027-01-08T16:00:00.000Z' }; // 9:00 am on Friday 8 January in Denver
  assert.equal(isUpcoming(event, new Date('2027-01-08T12:00:00.000Z')), true);
  // 8:00 pm in Denver, already 9 January in UTC.
  assert.equal(isUpcoming(event, new Date('2027-01-09T03:00:00.000Z')), true);
  assert.equal(isUpcoming(event, new Date('2027-01-09T06:59:59.000Z')), true);
  // Midnight in Denver.
  assert.equal(isUpcoming(event, new Date('2027-01-09T07:00:00.000Z')), false);
});

test('upcoming events come soonest first and past ones drop out', () => {
  const events = [
    { title: 'later', start: '2027-03-01T02:00:00.000Z' },
    { title: 'past', start: '2026-12-01T02:00:00.000Z' },
    { title: 'sooner', start: '2027-02-01T02:00:00.000Z' },
  ];
  const now = new Date('2027-01-01T00:00:00.000Z');
  assert.deepEqual(upcomingEvents(events, now).map((e) => e.title), ['sooner', 'later']);
});
