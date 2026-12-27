/**
 * Public Cal.com booking — no sign-in.
 * Saves guest form data via POST /api/marketing-enquiries (public API),
 * tagged so it appears under Admin → Counselling Requests.
 */

import { saveMarketingEnquiry } from './saveMarketingEnquiry';
import { validateEmail, validatePhone } from './formValidation';
import { BOOKING_CONFIG } from './careerCounsellingSlots';

export const CAREER_COUNSELLING_SOURCE = 'Career Counselling Booking';
/**
 * Compact structured message for admin parsing — avoid repeating name/email/phone
 * (those already have dedicated API fields).
 */
function buildMessage(fields) {
  return [
    `Education: ${fields.education}`,
    `City: ${fields.city}`,
    `Slot: ${fields.scheduledLabel}`,
    `Timezone: ${fields.timezone}`,
    `ISO: ${fields.scheduledIso}`,
    `Reason: ${fields.reason}`,
  ].join('\n');
}

/**
 * Guest booking from form fields only — no auth.
 */
export async function submitCareerCounsellingBooking(input) {
  const name = input.name?.trim() || '';
  const email = input.email?.trim() || '';
  const phone = input.phone?.trim() || '';
  const education = input.education?.trim() || '';
  const city = input.city?.trim() || '';
  const reason = input.reason?.trim() || '';

  if (!name) return { success: false, field: 'name', message: 'Please enter your name.' };
  const emailError = validateEmail(email);
  if (emailError) return { success: false, field: 'email', message: emailError };
  const phoneError = validatePhone(phone);
  if (phoneError) return { success: false, field: 'phone', message: phoneError };
  if (!education) {
    return { success: false, field: 'education', message: 'Education is required.' };
  }
  if (!city) {
    return { success: false, field: 'city', message: 'City is required.' };
  }
  if (!reason) {
    return { success: false, field: 'reason', message: 'Reason is required.' };
  }
  if (!input.scheduledIso) {
    return { success: false, field: 'slot', message: 'Please select a time slot.' };
  }

  const fields = {
    name,
    email,
    phone,
    education,
    city,
    reason,
    scheduledIso: input.scheduledIso,
    scheduledLabel: input.scheduledLabel,
    timezone: input.timezone || BOOKING_CONFIG.defaultTimezone,
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
  };

  const message = buildMessage(fields);

  const saveResult = await saveMarketingEnquiry({
    name,
    phone,
    email,
    courseName: BOOKING_CONFIG.title,
    coursePrice: fields.scheduledLabel,
    learnerType: 'Career Counselling',
    message,
    source: CAREER_COUNSELLING_SOURCE,
    type: 'enquiry',
    pageUrl: fields.pageUrl,
  });

  if (!saveResult.success) {
    return {
      success: false,
      message:
        saveResult.message ||
        'Unable to save your booking. Please try again or email support@ibridge360.com.',
    };
  }

  return {
    success: true,
    saved: true,
    data: saveResult.data,
  };
}
