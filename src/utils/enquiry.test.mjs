import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getTodayDateString,
  getNextSaturdayDateString,
  formatTime12Hour,
  validateEnquiryForm,
  buildWhatsAppMessage,
} from './enquiry.js';

test('formatTime12Hour formats 24h times into 12-hour format', () => {
  assert.equal(formatTime12Hour('18:00'), '6:00 PM');
  assert.equal(formatTime12Hour('18:00', { compact: true }), '6 pm');
  assert.equal(formatTime12Hour('09:30', { compact: true }), '9:30 am');
  assert.equal(formatTime12Hour('00:15'), '12:15 AM');
});

test('validateEnquiryForm rejects past pickup dates and missing fields', () => {
  const errors = validateEnquiryForm({
    flavour: 'Rasmalai',
    weight: '1 kg',
    pickupDate: '2020-01-01',
    pickupTime: '18:00',
    cakeMessage: '',
    notes: '',
  });
  assert.equal(errors.pickupDate, 'Pickup date cannot be in the past.');
  assert.equal(errors.cakeMessage, 'Please enter a message to write on the cake.');
});

test('validateEnquiryForm accepts valid sample enquiry', () => {
  const errors = validateEnquiryForm({
    flavour: 'Rasmalai',
    weight: '1 kg',
    pickupDate: getNextSaturdayDateString(),
    pickupTime: '18:00',
    cakeMessage: 'Happy Birthday Aarav',
    notes: '',
  });
  assert.deepEqual(errors, {});
});

test('buildWhatsAppMessage omits empty notes and includes non-empty notes', () => {
  const nextSat = getNextSaturdayDateString();
  const baseMsg = buildWhatsAppMessage({
    flavour: 'Rasmalai',
    weight: '1 kg',
    pickupDate: nextSat,
    pickupTime: '18:00',
    cakeMessage: 'Happy Birthday Aarav',
    notes: '',
  });
  assert.match(baseMsg, /Hello Vrundavan Bakery!/);
  assert.match(baseMsg, /1 kg Rasmalai cake Saturday 6 pm pickup ke liye available hai\?/);
  assert.match(baseMsg, /"Happy Birthday Aarav" likhna hai\./);
  assert.doesNotMatch(baseMsg, /Notes:/);

  const withNotes = buildWhatsAppMessage({
    flavour: 'Black Forest',
    weight: '500 g',
    pickupDate: getTodayDateString(),
    pickupTime: '17:30',
    cakeMessage: 'Happy Anniversary',
    notes: 'Eggless please',
  });
  assert.match(withNotes, /Notes: Eggless please/);
});
