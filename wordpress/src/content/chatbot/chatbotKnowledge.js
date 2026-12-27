import contactUsData from '../company/contactUsData.js';


/** The advisor persona users chat with. */
export const ADVISOR = {
  name: 'San',
  role: 'iBridge360 Product Advisor',
};

/** Three separate chat widgets — order is LMS, NexBridge, Hackathon. */
export const CHAT_BOTS = {
  lms: {
    id: 'lms',
    shortLabel: 'LMS',
    label: 'iBridge360 LMS',
    role: 'iBridge360 LMS Advisor',
    blurb: 'Programs, AI tools, mentors, career readiness',
    teaser: `Hi, I'm ${ADVISOR.name} 👋 Ask me anything about iBridge360 LMS.`,
    hello: `Hi there! 👋 I'm **${ADVISOR.name}**, your **iBridge360 LMS** advisor.`,
    ask: 'I can walk you through iBridge360 LMS — programs, AI tools, mentors, and how to get a demo. What would you like to know?',
  },
  assessment: {
    id: 'assessment',
    shortLabel: 'NexBridge',
    label: 'NexBridge Assessment',
    role: 'NexBridge Assessment Advisor',
    blurb: 'Proctored exams, AI monitoring, analytics',
    teaser: `Hi, I'm ${ADVISOR.name} 👋 Ask me about the NexBridge proctored assessment platform.`,
    hello: `Hi there! 👋 I'm **${ADVISOR.name}**, your **NexBridge** advisor — our proctored assessment platform.`,
    ask: 'I can cover secure exams, AI proctoring, coding tests, reports, and demos. What shall we start with?',
  },
  hackathon: {
    id: 'hackathon',
    shortLabel: 'Code Arena',
    label: 'iB Code Arena',
    role: 'iB Code Arena Advisor',
    blurb: 'Contests, coding rounds, leaderboards',
    teaser: `Hi, I'm ${ADVISOR.name} 👋 Ask me about iB Code Arena.`,
    hello: `Hi there! 👋 I'm **${ADVISOR.name}**, your **iB Code Arena** advisor.`,
    ask: 'I can explain contests, coding assessments, leaderboards, and how campuses/hiring teams run events. What would you like to know?',
  },
};

export const CHAT_BOT_ORDER = ['lms', 'assessment', 'hackathon'];

/** @deprecated use CHAT_BOTS — kept for lead-form labels */
export const CHAT_TOPICS = CHAT_BOTS;

/** Quick prompts shown in LMS mode */
export const LMS_QUICK_PROMPTS = [
  { label: 'What is iBridge360 LMS?', question: 'What is iBridge360 LMS? Explain everything it includes.' },
  { label: 'Our programs', question: 'What career programs does iBridge360 offer right now? List them with paths.' },
  { label: 'All LMS features', question: 'List every iBridge360 LMS feature and service included.' },
  { label: 'AI learning tools', question: 'What AI learning services does iBridge360 LMS include?' },
  { label: 'Mentors & jobs', question: 'How do mentoring, counselling, and job assistance work in iBridge360 LMS?' },
  { label: 'Book a demo', question: 'How can I request an iBridge360 LMS demo or enrol in a program?' },
];

/** Quick prompts for Assessment Platform (NexBridge) */
export const ASSESSMENT_QUICK_PROMPTS = [
  {
    label: 'What is NexBridge?',
    question: 'What is the Assessment Platform / NexBridge? Explain what it does.',
  },
  {
    label: 'All features',
    question: 'List every Assessment Platform feature — builder, proctoring, coding, reports, everything.',
  },
  {
    label: 'AI proctoring',
    question: 'How does AI-powered proctoring and secure online exams work?',
  },
  {
    label: 'Coding assessments',
    question: 'Can I run coding assessments? What does that include?',
  },
  {
    label: 'Who is it for?',
    question: 'Who should use the Assessment Platform — hiring, campus, certification, employees?',
  },
  {
    label: 'vs iBridge360 LMS',
    question: 'How is NexBridge different from iBridge360 LMS?',
  },
  {
    label: 'Explore / demo',
    question: 'How can I explore NexBridge or request a demo?',
  },
];

/** Quick prompts for iB Code Arena */
export const HACKATHON_QUICK_PROMPTS = [
  {
    label: 'What is Code Arena?',
    question: 'What is iB Code Arena? Explain what it does.',
  },
  {
    label: 'All features',
    question: 'List every iB Code Arena feature from the product page.',
  },
  {
    label: 'How a contest runs',
    question: 'How does a Code Arena contest work — lobby, timed contest, run code, leaderboard?',
  },
  {
    label: 'Languages',
    question: 'Which programming languages does iB Code Arena support?',
  },
  {
    label: 'Who is it for?',
    question: 'Who should use iB Code Arena — campuses, hiring, bootcamps?',
  },
  {
    label: 'vs NexBridge',
    question: 'How is iB Code Arena different from the NexBridge Assessment Platform?',
  },
  {
    label: 'Request a demo',
    question: 'How can I request an iB Code Arena demo?',
  },
];

export const LMS_WELCOME =
  "You're in the **iBridge360 LMS** chat 😊 Ask about the LMS platform or our career programs — Data Engineering, Analytics, Full Stack, Data Science, and more.\n\nTap a question below or just ask.";

export const ASSESSMENT_WELCOME =
  "You're in the **NexBridge** chat 📊 That's our proctored assessment platform — secure exams, AI monitoring, coding tests and analytics.\n\nExplore https://ibcodex.ibridge360.com/ or tap a question below.";

export const HACKATHON_WELCOME =
  "You're in the **iB Code Arena** chat 🏆 Timed coding contests, Monaco editor, auto tests and leaderboards.\n\nProduct page: /code-arena. Tap a question or ask anything about Code Arena.";

/* ── Talk-to-the-team capture ──────────────────────────────────────────
   Same fields the Contact Us page collects, submitted through the same
   /api/marketing-enquiries endpoint. */

export const LEAD_FORM = {
  learnerOptions: contactUsData.form?.learnerOptions || [
    'Corporate Learner',
    'Individual Learner',
    'Institution Learner',
  ],
  source: 'Chatbot',
  title: 'Talk to our team',
  subtitle: 'Share a few details and our advisors will get back to you within 24 hours.',
  consent: 'By sending this, you agree to be contacted by iBridge360 about your enquiry.',
};

export const LEAD_INTRO =
  "Happy to get you to the right person 🙌 Just drop your details below and our team will reach out — usually within a day.";

export const LEAD_SUCCESS =
  "Got it — thank you! ✅ Our team will get in touch shortly.\n\nMeanwhile you can reach us at support@ibridge360.com or +91 96112 60360. Anything else you'd like to know?";

/** Phrases that mean "put me in touch" — opens the details card in chat. */
export const LEAD_INTENT_PATTERN =
  /\b(contact|call me|callback|call back|reach me|get in touch|talk to (a |an |the )?(human|person|someone|team|advisor|sales)|speak to|connect me|demo|price|pricing|cost|fees?|quote|proposal|enrol|enroll|admission|apply|sign ?up|join|register|counsell?ing|brochure)\b/i;
