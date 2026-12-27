import nodemailer from 'nodemailer';

const HTML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

function safeHttpUrl(value = '') {
  try {
    const url = new URL(String(value));
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function safeEmailAddress(value = '') {
  const email = String(value).trim();
  return /^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ? email : '';
}

function mailtoUrl(email, subject) {
  if (!email) return '';

  const recipient = encodeURIComponent(email).replace('%40', '@');
  if (!subject) return `mailto:${recipient}`;

  const query = new URLSearchParams({ subject: subject.replace(/[\r\n]+/g, ' ') });
  return `mailto:${recipient}?${query.toString().replace(/\+/g, '%20')}`;
}

function telUrl(value = '') {
  const number = String(value).trim().replace(/[\s().-]/g, '');
  return /^\+?[0-9]+$/.test(number) ? `tel:${number}` : '';
}

function contactLink(value, href) {
  const text = escapeHtml(value);
  return href
    ? `<a href="${escapeHtml(href)}" style="color: #18479F; text-decoration: none; font-weight: 600;">${text}</a>`
    : text;
}

export async function sendCareerLeadNotificationEmail(application = {}) {
  const host = process.env.Email_Host || 'smtp.dreamhost.com';
  const port = parseInt(process.env.Email_Port, 10) || 587;
  const user = process.env.Email_ID || process.env.SMTP_FROM || 'system@ibridge360.com';
  const pass = process.env.Email_Pwd;
  if (!pass?.trim()) {
    return { ok: false, error: 'SMTP password is not configured' };
  }
  const toEmail = process.env.LEAD_NOTIFICATION_EMAIL || process.env.PUBLIC_ENQUIRY_TO_EMAIL || 'support@ibridge360.com';
  const fromEmail = process.env.SMTP_FROM || user;
  const bccEmail = process.env.Email_Bcc || undefined;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const {
    name = '',
    email = '',
    phone = '',
    role = 'Open Role',
    department = '',
    workMode = '',
    experience = '',
    currentCtc = '',
    expectedCtc = '',
    noticePeriod = '',
    joiningDate = '',
    currentLocation = '',
    relocate = '',
    travel = '',
    dateOfBirth = '',
    maritalStatus = '',
    techStack = '',
    roleNote = '',
    note = '',
    profileUrl = '',
    resumeUrl = '',
    pageUrl = '',
  } = application;

  const subject = `New Career Application: ${role} — ${name}`;

  const emailLink = mailtoUrl(safeEmailAddress(email));
  const phoneLink = telUrl(phone);
  const resumeLink = safeHttpUrl(resumeUrl);
  const pageLink = safeHttpUrl(pageUrl);
  const profileLink = safeHttpUrl(profileUrl);

  const row = (label, val, href) => {
    if (!val) return '';
    return `<tr>
      <td style="padding: 10px 14px; font-weight: 600; color: #475569; width: 180px; vertical-align: top; border-bottom: 1px solid #e2e8f0;">${escapeHtml(label)}</td>
      <td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${href ? contactLink(val, href) : escapeHtml(val)}</td>
    </tr>`;
  };

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a; line-height: 1.5;">
  <div style="max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);">
    
    <!-- Brand Header -->
    <div style="background: linear-gradient(135deg, #123A85 0%, #18479F 100%); padding: 24px 28px; color: #ffffff;">
      <h1 style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em;">New Job Application Received</h1>
      <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.95;">Role: <strong style="color: #ffffff;">${escapeHtml(role)}</strong></p>
    </div>

    <div style="padding: 24px 28px;">
      
      <!-- Primary Candidate Contacts -->
      <div style="background-color: #f0f5ff; border: 1px solid #c7d9fc; border-radius: 8px; padding: 16px 20px; margin-bottom: 24px;">
        <h2 style="margin: 0 0 12px; font-size: 16px; color: #18479F; font-weight: 700;">Candidate Overview</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 4px 0; font-weight: 600; color: #475569; width: 140px;">Full Name:</td>
            <td style="padding: 4px 0; font-weight: 700; color: #0f172a;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; font-weight: 600; color: #475569;">Email Address:</td>
            <td style="padding: 4px 0;">${contactLink(email, emailLink)}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; font-weight: 600; color: #475569;">Phone Number:</td>
            <td style="padding: 4px 0;">${contactLink(phone, phoneLink)}</td>
          </tr>
        </table>
      </div>

      <!-- Resume CTA Button -->
      ${
        resumeLink
          ? `<div style="text-align: center; margin: 28px 0; padding: 20px; background: #fafafa; border: 1.5px dashed #18479F; border-radius: 10px;">
              <p style="margin: 0 0 12px; font-size: 14px; color: #334155; font-weight: 600;">Candidate Resume (Stored in AWS S3):</p>
              <a href="${escapeHtml(resumeLink)}" target="_blank" rel="noopener noreferrer" style="background-color: #18479F; color: #ffffff; padding: 12px 30px; font-size: 15px; font-weight: 600; text-decoration: none; border-radius: 8px; display: inline-block; box-shadow: 0 4px 12px rgba(24, 71, 159, 0.25);">
                📄 Open Resume in the AWS Console
              </a>
              <div style="margin-top: 10px; font-size: 11px; color: #64748b; word-break: break-all;">
                AWS Console Link: <a href="${escapeHtml(resumeLink)}" style="color: #18479F;">${escapeHtml(resumeLink)}</a>
              </div>
            </div>`
          : ''
      }

      <!-- Detailed Candidate Profile -->
      <h3 style="margin: 20px 0 10px; font-size: 15px; color: #0f172a; border-bottom: 2px solid #18479F; padding-bottom: 6px;">Application Details</h3>
      <table style="width: 100%; border-collapse: collapse; font-size: 13.5px;">
        ${row('Role Applied', role)}
        ${row('Department', department)}
        ${row('Work Mode', workMode)}
        ${row('Total Experience', experience)}
        ${row('Current CTC', currentCtc ? `₹ ${currentCtc} LPA` : '')}
        ${row('Expected CTC', expectedCtc ? `₹ ${expectedCtc} LPA` : '')}
        ${row('Notice Period', noticePeriod)}
        ${row('Earliest Joining', joiningDate)}
        ${row('Current Location', currentLocation)}
        ${row('Relocate to Bangalore', relocate)}
        ${row('Comfortable Travelling', travel)}
        ${row('Date of Birth', dateOfBirth)}
        ${row('Marital Status', maritalStatus)}
        ${row('Skills / Tech Stack', techStack)}
        ${row('Profile / Portfolio', profileUrl, profileLink)}
        ${row('Why This Role', roleNote || note)}
        ${row('Submitted From Page', pageUrl, pageLink)}
      </table>

      <!-- Footer Info -->
      <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
        Sent via iBridge360 Career Portal • Notification to ${escapeHtml(toEmail)}
      </div>
    </div>
  </div>
</body>
</html>`;

  const text = `New Career Application: ${role}
Candidate Name: ${name}
Email: ${email}
Phone: ${phone}
Resume Link (AWS S3): ${resumeLink || 'None'}

Work Experience: ${experience}
Current CTC: ${currentCtc ? `₹ ${currentCtc} LPA` : 'N/A'}
Expected CTC: ${expectedCtc ? `₹ ${expectedCtc} LPA` : 'N/A'}
Notice Period: ${noticePeriod}
Earliest Joining: ${joiningDate}
Current Location: ${currentLocation}
Relocate: ${relocate}
Travel: ${travel}
Skills / Tech Stack: ${techStack}
Note: ${roleNote || note}
Page: ${pageLink}
`;

  try {
    const info = await transporter.sendMail({
      from: `"iBridge360 Careers" <${fromEmail}>`,
      to: toEmail,
      bcc: bccEmail,
      subject,
      text,
      html,
    });
    console.log('[lead-email] Lead notification sent successfully! MessageId:', info.messageId);
    return { ok: true, messageId: info.messageId };
  } catch (err) {
    console.error('[lead-email] Failed to send lead email:', err);
    return { ok: false, error: err.message };
  }
}

export async function sendEnquiryLeadNotificationEmail(enquiry = {}) {
  const host = process.env.Email_Host || 'smtp.dreamhost.com';
  const port = parseInt(process.env.Email_Port, 10) || 587;
  const user = process.env.Email_ID || process.env.SMTP_FROM || 'system@ibridge360.com';
  const pass = process.env.Email_Pwd;
  if (!pass?.trim()) {
    return { ok: false, error: 'SMTP password is not configured' };
  }
  const toEmail = process.env.LEAD_NOTIFICATION_EMAIL || process.env.PUBLIC_ENQUIRY_TO_EMAIL || 'support@ibridge360.com';
  const fromEmail = process.env.SMTP_FROM || user;
  const bccEmail = process.env.Email_Bcc || undefined;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const {
    name = '',
    email = '',
    phone = '',
    courseName = '',
    coursePrice = '',
    learnerType = '',
    message = '',
    source = 'Website Enquiry',
    pageUrl = '',
  } = enquiry;

  const isBrochure = /brochure/i.test(source);
  const subject = isBrochure
    ? `New Brochure Download Request: ${courseName || 'Course'} — ${name}`
    : `New Program Enquiry: ${courseName || 'General'} — ${name}`;

  const emailAddress = safeEmailAddress(email);
  const emailLink = mailtoUrl(emailAddress);
  const replyLink = mailtoUrl(emailAddress, `Re: iBridge360 ${courseName || 'Program'} Enquiry`);
  const phoneLink = telUrl(phone);
  const pageLink = safeHttpUrl(pageUrl);

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a; line-height: 1.5;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);">
    
    <!-- Brand Header -->
    <div style="background: linear-gradient(135deg, #123A85 0%, #18479F 100%); padding: 24px 28px; color: #ffffff;">
      <h1 style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em;">
        ${isBrochure ? 'New Brochure Download Request' : 'New Program Enquiry Received'}
      </h1>
      <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.95;">
        Program: <strong style="color: #ffffff;">${escapeHtml(courseName || 'General Enquiry')}</strong>
      </p>
    </div>

    <div style="padding: 24px 28px;">
      
      <!-- Primary Lead Details -->
      <div style="background-color: #f0f5ff; border: 1px solid #c7d9fc; border-radius: 8px; padding: 16px 20px; margin-bottom: 20px;">
        <h2 style="margin: 0 0 12px; font-size: 16px; color: #18479F; font-weight: 700;">Prospect Details</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569; width: 140px;">Full Name:</td>
            <td style="padding: 6px 0; font-weight: 700; color: #0f172a;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Email Address:</td>
            <td style="padding: 6px 0;">${contactLink(email, emailLink)}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Phone Number:</td>
            <td style="padding: 6px 0;">${contactLink(phone, phoneLink)}</td>
          </tr>
          ${courseName ? `<tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Program:</td>
            <td style="padding: 6px 0; font-weight: 700; color: #18479F;">${escapeHtml(courseName)}</td>
          </tr>` : ''}
          ${coursePrice ? `<tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Program Fee:</td>
            <td style="padding: 6px 0; color: #0f172a;">₹${escapeHtml(coursePrice)}</td>
          </tr>` : ''}
          ${learnerType ? `<tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Learner Type:</td>
            <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(learnerType)}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Source:</td>
            <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(source || 'Website form')}</td>
          </tr>
          ${pageUrl ? `<tr>
            <td style="padding: 6px 0; font-weight: 600; color: #475569;">Page URL:</td>
            <td style="padding: 6px 0; font-size: 13px;">${contactLink(pageUrl, pageLink)}</td>
          </tr>` : ''}
        </table>
      </div>

      ${message ? `
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px 20px; margin-bottom: 20px;">
        <h3 style="margin: 0 0 8px; font-size: 14px; color: #334155; font-weight: 600;">Message / Note:</h3>
        <p style="margin: 0; font-size: 14px; color: #0f172a; white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>` : ''}

      <!-- Quick Action Buttons -->
      <div style="text-align: center; margin: 24px 0 10px;">
        ${phoneLink ? `<a href="${escapeHtml(phoneLink)}" style="background-color: #18479F; color: #ffffff; padding: 10px 22px; font-size: 14px; font-weight: 600; text-decoration: none; border-radius: 8px; display: inline-block; margin-right: 10px;">
          📞 Call Prospect
        </a>` : ''}
        ${replyLink ? `<a href="${escapeHtml(replyLink)}" style="background-color: #ffffff; color: #18479F; border: 1.5px solid #18479F; padding: 9px 20px; font-size: 14px; font-weight: 600; text-decoration: none; border-radius: 8px; display: inline-block;">
          ✉️ Email Prospect
        </a>` : ''}
      </div>

    </div>

    <!-- Footer -->
    <div style="background-color: #f1f5f9; padding: 14px 28px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
      This lead was captured via iBridge360 (${escapeHtml(source || 'Website Enquiry Form')}).
    </div>
  </div>
</body>
</html>`;

  const text = `
New Program Enquiry Received!
----------------------------
Program: ${courseName || 'General Enquiry'}
Name: ${name}
Email: ${email}
Phone: ${phone}
Source: ${source}
Page URL: ${pageUrl}
Message: ${message}
`;

  try {
    const info = await transporter.sendMail({
      from: `"iBridge360 Enquiry Desk" <${fromEmail}>`,
      to: toEmail,
      bcc: bccEmail,
      replyTo: emailAddress || undefined,
      subject,
      text,
      html,
    });
    console.log('[enquiry-email] Enquiry notification sent successfully! MessageId:', info.messageId);
    return { ok: true, messageId: info.messageId };
  } catch (err) {
    console.error('[enquiry-email] Failed to send enquiry email:', err);
    return { ok: false, error: err.message };
  }
}

