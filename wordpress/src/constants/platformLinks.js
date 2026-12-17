/** Platform links used across the marketing site. */
export const PLATFORM_LOGIN_PATH = 'https://lms.ibridge360.com/';

/** LMS platform base URL for enrollment & payment checkout. */
export const LMS_BASE_URL =
  (typeof import.meta !== 'undefined' &&
    (import.meta.env?.PUBLIC_LMS_URL ||
      import.meta.env?.PUBLIC_IBRIDGE_LMS_URL ||
      import.meta.env?.VITE_LMS_URL)) ||
  'https://lms.ibridge360.com';

/** Build LMS payment URL for a given programId. */
export function getLmsPaymentUrl(programId) {
  const base = LMS_BASE_URL.replace(/\/+$/, '');
  return `${base}/paymentProcess/${encodeURIComponent(programId)}`;
}

/** Find Your Job / Explore — learner platform (external). */
export const PLATFORM_EXPLORE_PATH = 'https://learner.ibridge360.com/explore';

export const PLATFORM_CUSTOMIZE_PROGRAMS_PATH = 'https://lms.ibridge360.com/customizePrograms';

export function isExternalPlatformUrl(url = '') {
  return /^https?:\/\//i.test(url);
}
