import { repeat, digits } from '../utils/helpers';
import type { ContactData } from '../pages/contact.page';

/** Text shown after a successful submit. */
export const confirmationFor = (name: string) => `Thanks for getting in touch ${name}!`;

/** Name with a hyphen and an apostrophe (TC_07). */
export const specialName = "Anne-Marie O'Neil";

export const validContact: ContactData = {
  name: 'QA Tester',
  email: 'qa.tester@example.com',
  phone: '01234567890',
  subject: 'Booking enquiry',
  message: 'Hello, I would like to enquire about room availability.',
};

/** Limits observed on the site. */
export const limits = {
  subject: { min: 5, max: 100 },
  phone: { min: 11, max: 21 },
  message: { min: 20, max: 2000 },        
};

/** Expected validation messages. */
export const messages = {
  phone: 'Phone must be between 11 and 21 characters',
  subject: 'Subject must be between 5 and 100 characters',
  message: 'Message must be between 20 and 2000 characters',
  invalidEmail: 'must be a well-formed email address',
  blank: {
    name: 'Name may not be blank',
    email: 'Email may not be blank',
    phone: 'Phone may not be blank',
    subject: 'Subject may not be blank',
    message: 'Message may not be blank',
  },
};
export const subjectOf = (n: number) => repeat(n);
export const phoneOf = (n: number) => digits(n);
export const messageOf = (n: number) => repeat(n, 'm');