/** Central place for environment settings. Override with env vars, e.g. BASE_URL=... npm test */
export const env = {
  baseURL: process.env.BASE_URL ?? 'https://automationintesting.online',
};
