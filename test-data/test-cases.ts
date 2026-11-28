/** Single source of truth for the manual test cases. Used to generate the Excel sheet. */
export type TestType = 'Positive' | 'Negative' | 'BVA';

export interface ManualTestCase {
  id: string; // must match the TC_xx_... prefix used in the Playwright test title
  scenario: string;
  type: TestType;
  preconditions: string;
  steps: string[];
  data: string;
  expected: string;
}

const HOME = 'Browser open; site https://automationintesting.online is reachable.';
const CONTACT = 'Home page is open and the "Send Us a Message" form is visible.';
const OK = 'Valid values: Name "QA Tester", Email qa.tester@example.com, Phone 01234567890, Subject "Booking enquiry", Message (>= 20 chars).';
const RES = 'Room booking page is open: /reservation/1 with check-in/check-out dates 60 and 62 days from today.';

export const testCases: ManualTestCase[] = [
  // ---------------- Positive (10) ----------------
  { id: 'TC_01_Home_PageLoads', scenario: 'Home page loads with heading and main navigation', type: 'Positive', preconditions: HOME,
    steps: ['Open https://automationintesting.online', 'Observe page title, heading and the navigation bar'],
    data: 'N/A', expected: 'Title contains "Restful-booker-platform demo"; heading "Welcome to Shady Meadows B&B"; Rooms, Contact and Admin links are visible.' },
  { id: 'TC_02_Nav_RoomsLink', scenario: '"Rooms" navigation link scrolls to the rooms section', type: 'Positive', preconditions: HOME,
    steps: ['Open the home page', 'Click "Rooms" in the navigation bar'], data: 'N/A',
    expected: 'URL ends with #rooms and the "Our Rooms" heading is in the viewport.' },
  { id: 'TC_03_Nav_ContactLink', scenario: '"Contact" navigation link scrolls to the contact form', type: 'Positive', preconditions: HOME,
    steps: ['Open the home page', 'Click "Contact" in the navigation bar'], data: 'N/A',
    expected: 'URL ends with #contact and the "Send Us a Message" heading is in the viewport.' },
  { id: 'TC_04_Rooms_AreListed', scenario: 'Available rooms are listed with a "Book now" link', type: 'Positive', preconditions: HOME,
    steps: ['Open the home page', 'Scroll to "Our Rooms"'], data: 'N/A',
    expected: 'The "Our Rooms" section is shown and at least one room has a "Book now" link.' },
  { id: 'TC_05_Contact_ValidSubmission', scenario: 'Contact form accepts valid data', type: 'Positive', preconditions: CONTACT,
    steps: ['Fill all five fields with valid values', 'Click Submit'], data: OK,
    expected: 'Form is replaced by a "Thanks for getting in touch" confirmation; no error is shown.' },
  { id: 'TC_06_Contact_ConfirmationShowsNameAndSubject', scenario: 'Confirmation message repeats the sender name and subject', type: 'Positive', preconditions: CONTACT,
    steps: ['Fill all fields with valid values', 'Click Submit', 'Read the confirmation'], data: OK,
    expected: 'Message reads "Thanks for getting in touch QA Tester!" and shows the subject "Booking enquiry".' },
  { id: 'TC_07_Contact_SpecialCharactersInName', scenario: 'Name containing hyphen and apostrophe is accepted', type: 'Positive', preconditions: CONTACT,
    steps: ['Enter Name "Anne-Marie O\'Neil" and valid values in the other fields', 'Click Submit'],
    data: 'Name: Anne-Marie O\'Neil; other fields as valid values', expected: 'Confirmation message is shown; no error.' },
  { id: 'TC_08_Reservation_OpenFromRoomList', scenario: '"Book now" opens the room booking page', type: 'Positive', preconditions: HOME,
    steps: ['Open the home page', 'Click the first "Book now" link'], data: 'N/A',
    expected: 'URL matches /reservation/<id> and the "Price Summary" is displayed.' },
  { id: 'TC_09_Reservation_PriceSummary', scenario: 'Price summary is calculated correctly for two nights', type: 'Positive', preconditions: RES,
    steps: ['Open the booking page for room 1 with a 2-night stay', 'Read the Price Summary'], data: 'Rate £100/night, cleaning £25, service £15',
    expected: 'Shows "£100 x 2 nights" and a total of £240 (200 + 25 + 15).' },
  { id: 'TC_10_Reservation_GuestFormOpens', scenario: '"Reserve Now" reveals the guest details form', type: 'Positive', preconditions: RES,
    steps: ['Click "Reserve Now"'], data: 'N/A',
    expected: 'Firstname, Lastname, Email and Phone fields plus Reserve Now and Cancel buttons are shown.' },

  // ---------------- Negative (10) ----------------
  { id: 'TC_11_Contact_EmptyForm', scenario: 'Empty contact form is rejected', type: 'Negative', preconditions: CONTACT,
    steps: ['Leave every field empty', 'Click Submit'], data: 'All fields empty',
    expected: 'Errors shown for blank name, email, phone, subject and message; no confirmation.' },
  { id: 'TC_12_Contact_BlankName', scenario: 'Missing name is rejected', type: 'Negative', preconditions: CONTACT,
    steps: ['Leave Name empty, fill other fields validly', 'Click Submit'], data: 'Name: (empty); ' + OK,
    expected: 'Error "Name may not be blank"; no confirmation.' },
  { id: 'TC_13_Contact_BlankEmail', scenario: 'Missing email is rejected', type: 'Negative', preconditions: CONTACT,
    steps: ['Leave Email empty, fill other fields validly', 'Click Submit'], data: 'Email: (empty)',
    expected: 'Error "Email may not be blank"; no confirmation.' },
  { id: 'TC_14_Contact_InvalidEmailFormat', scenario: 'Email without "@" is not accepted', type: 'Negative', preconditions: CONTACT,
    steps: ['Enter Email "notanemail", fill other fields validly', 'Click Submit'], data: 'Email: notanemail',
    expected: 'Error "must be a well-formed email address" is shown; no confirmation.' },
  { id: 'TC_15_Contact_BlankPhone', scenario: 'Missing phone number is rejected', type: 'Negative', preconditions: CONTACT,
    steps: ['Leave Phone empty, fill other fields validly', 'Click Submit'], data: 'Phone: (empty)',
    expected: 'Errors "Phone may not be blank" and "Phone must be between 11 and 21 characters" are shown; no confirmation.' },
  { id: 'TC_16_Contact_BlankSubject', scenario: 'Missing subject is rejected', type: 'Negative', preconditions: CONTACT,
    steps: ['Leave Subject empty, fill other fields validly', 'Click Submit'], data: 'Subject: (empty)',
    expected: 'Errors "Subject may not be blank" and "Subject must be between 5 and 100 characters" are shown; no confirmation.' },
  { id: 'TC_17_Contact_BlankMessage', scenario: 'Missing message is rejected', type: 'Negative', preconditions: CONTACT,
    steps: ['Leave Message empty, fill other fields validly', 'Click Submit'], data: 'Message: (empty)',
    expected: 'Errors "Message may not be blank" and "Message must be between 20 and 2000 characters" are shown; no confirmation.' },
  { id: 'TC_18_Reservation_EmptyGuestForm', scenario: 'Empty guest form on the booking page is rejected', type: 'Negative', preconditions: RES,
    steps: ['Click "Reserve Now" to open the guest form', 'Click "Reserve Now" again without entering data'], data: 'All guest fields empty',
    expected: 'Errors shown: "Firstname should not be blank", "Lastname should not be blank", firstname size 3-18, lastname size 3-30, "must not be empty" (email and phone) and phone size 11-21.' },
  { id: 'TC_19_Reservation_BlankFirstname', scenario: 'Missing first name on the booking page is rejected', type: 'Negative', preconditions: RES,
    steps: ['Open the guest form', 'Leave Firstname empty, fill the other fields validly', 'Click "Reserve Now"'],
    data: 'Firstname: (empty); Lastname Tester; Email jane.tester@example.com; Phone 01234567890',
    expected: 'Errors "Firstname should not be blank" and "size must be between 3 and 18" are shown.' },
  { id: 'TC_20_Admin_InvalidLogin', scenario: 'Admin login with wrong credentials fails', type: 'Negative', preconditions: 'Admin login page https://automationintesting.online/admin is open.',
    steps: ['Enter an invalid username and password', 'Click Login'], data: 'Username: wronguser; Password: wrongpass',
    expected: 'Error "Invalid credentials" is shown and the user stays on the login screen.' },

  // ---------------- BVA (5) – limits: phone 11-21, subject 5-100, message 20-2000 ----------------
  { id: 'TC_21_BVA_Phone_Min', scenario: 'Phone lower boundary (min 11 characters)', type: 'BVA', preconditions: CONTACT,
    steps: ['Enter a 10-digit phone, other fields valid, Submit', 'Change phone to 11 digits, Submit'], data: 'Phone: 10 digits, then 11 digits',
    expected: '10 digits -> "Phone must be between 11 and 21 characters"; 11 digits -> accepted with confirmation.' },
  { id: 'TC_22_BVA_Phone_Max', scenario: 'Phone upper boundary (max 21 characters)', type: 'BVA', preconditions: CONTACT,
    steps: ['Enter a 22-digit phone, other fields valid, Submit', 'Change phone to 21 digits, Submit'], data: 'Phone: 22 digits, then 21 digits',
    expected: '22 digits -> "Phone must be between 11 and 21 characters"; 21 digits -> accepted.' },
  { id: 'TC_23_BVA_Subject_Min', scenario: 'Subject lower boundary (min 5 characters)', type: 'BVA', preconditions: CONTACT,
    steps: ['Enter a 4-character subject, other fields valid, Submit', 'Change subject to 5 characters, Submit'], data: 'Subject: 4 chars, then 5 chars',
    expected: '4 chars -> "Subject must be between 5 and 100 characters"; 5 chars -> accepted.' },
  { id: 'TC_24_BVA_Subject_Max', scenario: 'Subject upper boundary (max 100 characters)', type: 'BVA', preconditions: CONTACT,
    steps: ['Enter a 101-character subject, other fields valid, Submit', 'Change subject to 100 characters, Submit'], data: 'Subject: 101 chars, then 100 chars',
    expected: '101 chars -> "Subject must be between 5 and 100 characters"; 100 chars -> accepted.' },
  { id: 'TC_25_BVA_Message_Min', scenario: 'Message lower boundary (min 20 characters)', type: 'BVA', preconditions: CONTACT,
    steps: ['Enter a 19-character message, other fields valid, Submit', 'Change message to 20 characters, Submit'], data: 'Message: 19 chars, then 20 chars',
    expected: '19 chars -> "Message must be between 20 and 2000 characters"; 20 chars -> accepted.' },
];
