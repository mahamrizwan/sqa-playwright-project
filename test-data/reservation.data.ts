import { isoDateFromToday } from '../utils/helpers';

export const validGuest = {
  firstname: 'Jane',
  lastname: 'Tester',
  email: 'jane.tester@example.com',
  phone: '01234567890',
};

/** £100/night + £25 cleaning + £15 service fee. */
export const pricing = { room: 100, cleaning: 25, service: 15 };

/** The stay used by the booking tests: room 1, 60 to 62 days from today (2 nights). */
export const stay = {
  roomId: 1,
  checkin: isoDateFromToday(60),
  checkout: isoDateFromToday(62),
  nights: 2,
};

export const bookingUrl = /\/reservation\/\d+/;

export const messages = {
  firstnameBlank: 'Firstname should not be blank',
  firstnameSize: 'size must be between 3 and 18',
  lastnameBlank: 'Lastname should not be blank',
  lastnameSize: 'size must be between 3 and 30',
  notEmpty: 'must not be empty',          // shown for email and phone
  phoneSize: 'size must be between 11 and 21',
};