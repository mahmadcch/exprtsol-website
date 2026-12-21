// Blog data. Posts are Markdown files in src/blog-posts/. Add a post here, then run `node build.mjs`.
// seoTitle: the <title> text before " | eXPRTSOL" (keep the whole title at or under 60 characters).
// description: 120 to 160 characters. date: YYYY-MM-DD (the real publish date). updated: set when a post is materially revised.
import { site } from './data.mjs';

export const blogCategories = [
  { id: 'ai-voice', name: 'AI voice agents', blurb: 'Voice AI, receptionists and call handling' },
  { id: 'lead-gen', name: 'Lead generation', blurb: 'Capture, qualification and routing' },
  { id: 'automation', name: 'Business automation', blurb: 'Workflows, booking and integrations' },
  { id: 'ai-engineering', name: 'AI engineering', blurb: 'Chatbots, grounded assistants and custom builds' },
  { id: 'real-estate', name: 'Real estate', blurb: 'Brokerage automation and the lead concierge' },
  { id: 'pricing-guides', name: 'Pricing guides', blurb: 'What AI services cost and how to compare them' },
];

export const blogAuthor = { name: site.founder, role: `Founder, ${site.name}`, photo: site.founderPhoto };

const DATE = '2026-12-13';
const NEW = '2026-12-21'; // real date these guides were written
export const blogPosts = [
  { id: 'ai-voice-receptionist-cost', file: 'ai-voice-receptionist-cost-2025.md', category: 'pricing-guides', featured: true, date: DATE,
    title: 'AI Receptionist Cost: What You Actually Pay (and What Costs Extra)',
    seoTitle: 'AI Receptionist Cost: What You Really Pay',
    description: 'What an AI receptionist costs, what drives the price, which costs are extra, and how to work out your break-even before you buy any service.',
    tags: ['AI voice receptionist', 'pricing', 'managed vs DIY', 'break-even'] },
  { id: 'how-to-qualify-real-estate-leads-with-ai', file: 'how-to-qualify-real-estate-leads-with-ai.md', category: 'real-estate', featured: true, date: DATE,
    title: 'AI Lead Qualification for Real Estate: A Practical Framework',
    seoTitle: 'AI Lead Qualification for Real Estate: A Framework',
    description: 'The questions, routing rules and CRM record that turn after-hours inquiries into booked appointments, with qualification rules for buyers and sellers.',
    tags: ['lead qualification', 'real estate', 'AI concierge', 'CRM'] },
  { id: 'real-estate-crm-automation-guide', file: 'real-estate-crm-automation-guide.md', category: 'real-estate', featured: true, date: DATE,
    title: 'Real Estate CRM Automation: From Inquiry to Closed Deal',
    seoTitle: 'Real Estate CRM Automation: Inquiry to Close',
    description: 'Map the whole funnel from lead capture to closing admin, with routing rules, nurture sequences, task automation and a 90-day rollout plan for brokerages.',
    tags: ['CRM automation', 'real estate', 'lead routing', 'nurture'] },
  { id: 'conversational-ai-vs-ivr-which-wins', file: 'conversational-ai-vs-ivr-which-wins.md', category: 'ai-voice', featured: false, date: DATE,
    title: 'Conversational AI vs. IVR: Which Fits Your Inbound Calls?',
    seoTitle: 'Conversational AI vs IVR: Which Fits Your Calls?',
    description: 'Press-1 menus route callers; conversational AI can qualify and book during the call. See when each fits and how to measure the difference on your own calls.',
    tags: ['conversational AI', 'IVR', 'voice automation', 'inbound calls'] },
  { id: 'ai-lead-qualification-best-practices', file: 'ai-lead-qualification-best-practices.md', category: 'lead-gen', featured: false, date: DATE,
    title: 'AI Lead Qualification: What to Automate and What to Keep Human',
    seoTitle: 'AI Lead Qualification: Automate vs Keep Human',
    description: 'A three-zone framework for deciding which parts of lead qualification AI handles, which it assists, and which stay with people, plus a scoring template.',
    tags: ['lead qualification', 'human in the loop', 'lead scoring', 'sales process'] },
  { id: 'how-to-add-ai-chatbot-to-website', file: 'how-to-add-ai-chatbot-to-website.md', category: 'ai-engineering', featured: false, date: DATE,
    title: 'How to Add an AI Chatbot to a Small Business Website',
    seoTitle: 'Add an AI Chatbot to a Small Business Website',
    description: 'Compare five ways to add an AI chatbot to your website, from no-code widgets to custom builds, and learn what a grounded assistant means for your business.',
    tags: ['AI chatbot', 'website', 'grounded AI', 'implementation'] },
  { id: 'voice-ai-pricing-models-explained', file: 'voice-ai-pricing-models.md', category: 'pricing-guides', featured: false, date: DATE,
    title: 'Voice AI Pricing Per Minute and Four Other Models, Explained',
    seoTitle: 'Voice AI Pricing Per Minute: 5 Models Explained',
    description: 'Five ways voice AI is priced, who each suits, the questions to ask every vendor, and a formula to estimate your own monthly bill from current price pages.',
    tags: ['voice AI pricing', 'cost model', 'vendor questions', 'managed service'] },
  { id: 'ai-appointment-booking-small-business-guide', file: 'ai-appointment-booking-small-business.md', category: 'automation', featured: false, date: DATE,
    title: 'AI Appointment Booking for Small Business: A Setup Guide',
    seoTitle: 'AI Appointment Booking for Small Business: Setup',
    description: 'Set up AI appointment booking step by step: booking rules, calendar sync, conversation flow, reminders, edge cases and a launch checklist.',
    tags: ['appointment booking', 'calendar sync', 'small business', 'reminders'] },
  { id: 'speed-to-lead-real-estate-guide', file: 'speed-to-lead-real-estate-guide.md', category: 'real-estate', featured: false, date: NEW,
    title: 'Speed to Lead in Real Estate: A Practical Guide',
    seoTitle: 'Speed to Lead in Real Estate: A Practical Guide',
    description: 'What speed to lead means, a 30-minute test of your own response times, four numbers to track and how to cover nights, weekends and showings.',
    tags: ['speed to lead', 'real estate', 'response time', 'after hours'] },
  { id: 'ai-vs-human-answering-service-real-estate', file: 'ai-vs-human-answering-service-real-estate.md', category: 'real-estate', featured: false, date: NEW,
    title: 'AI Receptionist vs Human Answering Service for Real Estate',
    seoTitle: 'AI Receptionist vs Answering Service: Real Estate',
    description: 'An honest comparison of AI receptionists and human answering services for real estate, when each fits, when to combine them and eight questions to ask.',
    tags: ['answering service', 'AI receptionist', 'real estate', 'comparison'] },
];
