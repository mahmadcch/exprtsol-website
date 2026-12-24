// Product pages for the ten AI agents, the partner page and the industry pages.
// Facts on these pages come only from this file and src/data.mjs. No client names, results, ratings or
// statistics are stated here. Pricing is "request a quote" except where a published service price is linked.
// Keyword metrics (volume, difficulty) are NOT stored here: see seo/keyword-research.csv, where unverified values read "unknown".

export const products = [
  {
    slug: 'ai-voice-receptionist', brand: 'Revenue Concierge', name: 'AI Voice Receptionist', icon: 'phone',
    kw: 'AI voice receptionist services', kw2: ['after-hours AI receptionist', 'AI phone answering and appointment booking', 'AI inbound call automation'],
    title: 'AI Voice Receptionist Services | Revenue Concierge',
    desc: 'An AI voice receptionist that answers inbound calls, qualifies the caller, books the visit and hands off to your team. Built for your business. Get a quote.',
    h1: 'AI voice receptionist services for businesses that cannot miss a call',
    def: 'An AI voice receptionist is a phone agent that answers inbound calls, asks the questions your team would ask, books or routes the caller, and writes a record of the call. Revenue Concierge is eXPRTSOL’s managed version: scoped to your business, connected to your calendar and CRM, with a clear path to a person.',
    problems: ['Calls go to voicemail after hours and on busy days, and many callers never call back.', 'Front-desk staff are pulled away from customers to answer routine questions.', 'Call details live in memory or scribbled notes instead of the CRM.', 'Every caller gets a different answer depending on who picks up.'],
    uses: ['Answer and route inbound calls outside business hours.', 'Collect the same intake details on every call.', 'Book consultations, viewings or service visits into a live calendar.', 'Send a summary and next step to the right person.'],
    deliver: ['A call flow written with you: greeting, questions, routing rules and escalation rules.', 'A voice agent configured for your business, services and service area.', 'Calendar and CRM connections for the tools you already use.', 'A call log with a transcript and a short summary for each call.', 'A test period with your team before the agent answers real calls.'],
    how: [['Scope the calls', 'We review your call types, hours, services and the answers your team gives today.'], ['Write the flow', 'You approve the greeting, the questions, the booking rules and when a person takes over.'], ['Connect and test', 'We link calendar and CRM, then test with your team against real scenarios.'], ['Go live and tune', 'The agent answers calls. We review transcripts with you and adjust the flow.']],
    integ: ['Calendars such as Google Calendar and Outlook', 'CRMs such as GoHighLevel, HubSpot, Salesforce, Follow Up Boss, KvCore, Chime, Pipedrive and Zoho', 'Telephony providers and existing business numbers', 'Email and SMS alerts to your team'],
    does: ['Answers common questions from content you approve.', 'Collects caller name, number, reason for calling and timing.', 'Books into availability you define.', 'Transfers or takes a message when a person is needed.'],
    doesnt: ['Does not give legal, medical or financial advice.', 'Does not quote prices or make commitments you have not approved.', 'Does not replace your team for complex or sensitive calls.'],
    safe: ['Callers can ask for a person at any point.', 'Escalation rules are written down and tested before launch.', 'Call recording and disclosure wording are set with your own legal advice.', 'Anything the agent cannot answer is logged, not guessed.'],
    benefits: [['Fewer missed inquiries', 'Calls are answered outside office hours.'], ['Consistent intake', 'Every caller is asked the same questions.'], ['Cleaner records', 'Summaries land in your CRM.'], ['Staff time back', 'Routine calls stop interrupting the front desk.']],
    svc: 'conversational-voice-ai', pkg: 'ai-lead-assistant',
    demo: [['Caller', 'Hi, I need someone to look at my air conditioner tomorrow.'], ['Agent', 'I can help with that. What is the address, and is the unit not cooling or not turning on?'], ['Caller', 'Not cooling. It is at 48 Oak Street.'], ['Agent', 'Thank you. I can book a visit between 10 and noon tomorrow. Shall I confirm that?']],
    faq: [['How is an AI voice receptionist different from an answering service?', 'An answering service takes messages. An AI voice receptionist can ask your intake questions, check your calendar and book the visit during the call, then send your team a written summary.'], ['Can callers reach a person?', 'Yes. A caller can ask for a person at any time, and you decide who takes the call or when the agent takes a message instead.'], ['Which phone system does it work with?', 'We confirm this at scoping. Many setups keep your existing number and forward calls to the agent. Compatibility depends on your phone provider.'], ['What does it cost?', 'Pricing depends on call volume, integrations and call flow. Request a quote and we send a written scope with the price before any work starts.'], ['Is this the same as the real estate concierge?', 'No. The AI Real Estate Lead Concierge is a packaged product for brokerages with published prices. This page covers a voice receptionist built for any service business.']],
    related: ['ai-appointment-booking', 'ai-lead-qualification', 'ai-whatsapp-agent'], industries: ['home-services'],
  },
  {
    slug: 'ai-appointment-booking', brand: 'BookingFlow', name: 'AI Appointment Booking', icon: 'cal',
    kw: 'AI appointment booking services', kw2: ['AI appointment scheduling agent', 'AI appointment reminder automation', 'CRM appointment scheduling automation'],
    title: 'AI Appointment Booking Services | BookingFlow',
    desc: 'An AI booking agent that schedules, confirms, reschedules and reminds across chat, phone and email, syncing with your calendar and CRM. Request a quote.',
    h1: 'AI appointment booking that fills your calendar and cuts no-shows',
    def: 'AI appointment booking is an agent that offers open slots, confirms the booking, handles changes and sends reminders, using your real calendar availability. BookingFlow is built to your booking rules: service types, durations, buffers, staff and locations.',
    problems: ['Back-and-forth messages to find a time that works.', 'Double bookings when calendars are out of sync.', 'Missed appointments because reminders are manual or late.', 'Reschedules that arrive after hours and wait until morning.'],
    uses: ['Book consultations, estimates, viewings or classes.', 'Let a customer reschedule or cancel without calling.', 'Send reminders and confirmations on a schedule you set.', 'Fill a cancelled slot from a waiting list you provide.'],
    deliver: ['Booking rules written with you: service types, length, buffers, staff and areas.', 'A booking agent on the channels you choose.', 'A two-way link to your calendar so availability is always current.', 'Confirmation and reminder messages in your wording.', 'CRM updates so each booking is recorded against the contact.'],
    how: [['Map your rules', 'We list every appointment type and the rules behind it.'], ['Connect calendars', 'Availability is read from your live calendar, not a copy.'], ['Write the messages', 'You approve confirmations, reminders and reschedule wording.'], ['Launch and review', 'We track failed or unclear bookings and adjust the rules.']],
    integ: ['Google Calendar and Microsoft Outlook calendars', 'CRMs such as GoHighLevel, HubSpot, Salesforce, Follow Up Boss, KvCore, Chime, Pipedrive and Zoho', 'Email and SMS messaging', 'Your website chat or booking page'],
    does: ['Offers only slots that are genuinely free.', 'Books, confirms, reschedules and cancels.', 'Sends reminders and records outcomes.', 'Passes unusual requests to a person.'],
    doesnt: ['Does not override your availability or double-book.', 'Does not take payments unless a payment step is scoped and agreed.', 'Does not decide eligibility for a service you have not defined.'],
    safe: ['Bookings outside your rules go to a person for approval.', 'Customers can always ask for a human.', 'Personal details are collected only for the booking.', 'A log shows every booking, change and cancellation.'],
    benefits: [['Less admin', 'No manual back-and-forth to find a time.'], ['Fewer no-shows', 'Reminders go out on time.'], ['Accurate calendars', 'One source of availability.'], ['After-hours bookings', 'Customers book when they choose.']],
    svc: 'business-process-automation', pkg: 'workflow-automation',
    demo: [['Customer', 'Can I move my Thursday appointment?'], ['Agent', 'Of course. I have Friday at 9:30 or Monday at 2:00. Which suits you?'], ['Customer', 'Friday works.'], ['Agent', 'Done. Your appointment is Friday at 9:30. A reminder will go out the day before.']],
    faq: [['What is the difference between this and a booking link?', 'A booking link shows a form. A booking agent talks with the customer, answers simple questions, applies your rules and handles changes in the same conversation.'], ['Will it double-book?', 'It reads your calendar before offering a slot and writes the booking back. Calendar sync is tested before launch.'], ['Can it work with several staff or locations?', 'Yes, if the rules are defined. We scope staff, services and locations during the first step.'], ['Can it take payment or deposits?', 'Only if a payment step is scoped. It is not included by default.'], ['How is it priced?', 'By scope: appointment types, channels and integrations. Request a quote for a written scope and price.']],
    related: ['ai-voice-receptionist', 'ai-whatsapp-agent', 'ai-lead-qualification'], industries: ['home-services', 'professional-services'],
  },
  {
    slug: 'ai-lead-qualification', brand: 'IntentMatch', name: 'AI Lead Qualification', icon: 'user',
    kw: 'AI lead qualification services', kw2: ['automated inbound lead qualification', 'CRM lead routing automation', 'AI sales lead qualification agent'],
    title: 'AI Lead Qualification Services | IntentMatch',
    desc: 'Qualify inbound leads automatically with questions you define, score them against your criteria and route the best ones to the right person. Request a quote.',
    h1: 'AI lead qualification that routes the right inquiries to the right person',
    def: 'AI lead qualification asks each new inquiry the questions you would ask, scores the answers against criteria you set, and routes the lead to the right person with a written summary. IntentMatch is built around your definition of a good lead, not a generic score.',
    problems: ['Sales time goes to inquiries that were never a fit.', 'Hot leads wait in a shared inbox.', 'Scoring is a gut feeling that differs by person.', 'CRM records are thin, so follow-up starts from zero.'],
    uses: ['Ask budget, timing, location and need on every inquiry.', 'Score leads against criteria you approve.', 'Route by territory, service or deal size.', 'Alert the owner instantly for high-fit leads.'],
    deliver: ['A qualification script and scoring rules you approve.', 'An agent that runs the conversation on your forms, chat or email.', 'Routing rules into your CRM or inbox.', 'A summary on every lead: answers, score and reason.', 'A review of scored leads after the first weeks to refine the rules.'],
    how: [['Define a good lead', 'We write down fit criteria with your sales team.'], ['Build the questions', 'Short, plain questions that do not feel like a form.'], ['Set routing', 'Each score band goes to a named person or queue.'], ['Review and tune', 'We compare scores to real outcomes and adjust.']],
    integ: ['CRMs such as GoHighLevel, HubSpot, Salesforce, Follow Up Boss, KvCore, Chime, Pipedrive and Zoho', 'Website forms and chat', 'Email and Slack alerts', 'Calendars for booking a follow-up'],
    does: ['Collects structured answers.', 'Scores against rules you control.', 'Routes and alerts.', 'Writes a summary into the CRM record.'],
    doesnt: ['Does not reject a lead without your rule saying so.', 'Does not make credit, eligibility or legal decisions.', 'Does not replace a salesperson’s judgment on a close call.'],
    safe: ['Every score shows the reason behind it.', 'Borderline leads go to a person, not to the bin.', 'Scoring rules are plain text you can read and change.', 'Lead data is stored only where you direct it.'],
    benefits: [['Faster response', 'Strong leads are flagged at once.'], ['Focused sales time', 'Less time on poor fits.'], ['Consistent scoring', 'Same rules for every lead.'], ['Better CRM data', 'Each record starts with a summary.']],
    svc: 'ai-agents', pkg: 'ai-lead-assistant',
    demo: [['Visitor', 'I want a quote for a kitchen remodel.'], ['Agent', 'Happy to help. Which city is the property in, and when would you like to start?'], ['Visitor', 'Austin, ideally in the spring.'], ['Agent', 'Thanks. Is there a budget range I can pass to the estimator?']],
    faq: [['How does AI lead qualification work?', 'The agent asks a short set of questions, compares answers to your criteria, assigns a score or band and routes the lead with a summary.'], ['Who sets the scoring rules?', 'You do. We write them with you in plain language and you can change them.'], ['Does it work with my CRM?', 'We confirm your CRM at scoping. HubSpot and Salesforce are common. Others may need a custom connector.'], ['What happens to low-scoring leads?', 'You choose: nurture, send to a person, or send an automated reply. Nothing is discarded silently.'], ['What does it cost?', 'It depends on channels and CRM work. Request a quote for a written scope and price.']],
    related: ['ai-voice-receptionist', 'ai-sales-development', 'ai-appointment-booking'], industries: ['home-services', 'professional-services'],
  },
  {
    slug: 'ai-sales-development', brand: 'Pipeline Intelligence', name: 'AI Sales Development', icon: 'search',
    kw: 'AI sales development automation services', kw2: ['AI prospect research automation', 'B2B sales research automation', 'automated buying signal research'],
    title: 'AI Sales Development Automation | Pipeline Intelligence',
    desc: 'Automate prospect research and buying-signal tracking so reps start each outreach with context. Human-approved messages, CRM-ready notes. Request a quote.',
    h1: 'AI sales development automation for B2B prospect research',
    def: 'AI sales development automation does the research behind outreach: company background, roles, recent news and buying signals, summarized into a note a rep can use. Pipeline Intelligence prepares the research and drafts. A person approves anything that is sent.',
    problems: ['Reps spend hours on research before each message.', 'Notes are inconsistent and lost between tools.', 'Buying signals appear in news or job posts and are missed.', 'Generic outreach gets ignored.'],
    uses: ['Build a one-page brief on each target account.', 'Watch defined signals such as hiring, funding or leadership changes.', 'Draft message options for a rep to edit and approve.', 'Log notes and next steps to the CRM.'],
    deliver: ['A research template for your ideal customer profile.', 'An agent that gathers and summarizes public information.', 'A signal watch list built with your team.', 'Draft messages in your tone, marked for approval.', 'CRM notes created per account.'],
    how: [['Define the profile', 'We agree your target accounts and what makes one worth contacting.'], ['Choose the signals', 'Public events that suggest a need, such as hiring or a new location.'], ['Build the brief', 'The agent compiles a standard research note for each account.'], ['Approve and send', 'A rep reviews, edits and sends. Nothing goes out automatically.']],
    integ: ['CRMs such as HubSpot and Salesforce', 'Public web and news sources', 'Sales intelligence tools you already license', 'Email and calendar'],
    does: ['Summarizes public information with source links.', 'Flags signals you defined.', 'Drafts messages for human review.', 'Updates CRM notes.'],
    doesnt: ['Does not send outreach without approval.', 'Does not guarantee meetings or replies.', 'Does not collect private or non-public personal data.'],
    safe: ['A person approves every outbound message.', 'Sources are linked so facts can be checked.', 'Outreach follows email and privacy rules for the regions you sell into; confirm requirements with your own advisor.', 'Contacts who opt out are suppressed.'],
    benefits: [['Research in minutes', 'A brief is ready before the rep opens the account.'], ['Relevant outreach', 'Messages refer to real context.'], ['Consistent notes', 'Same format for every account.'], ['Signals not missed', 'Defined events are watched for you.']],
    svc: 'ai-agents', pkg: 'ai-integration-sprint',
    demo: [['Rep', 'Prepare a brief on a regional logistics firm we plan to contact.'], ['Agent', 'Here is a summary: size, services, two recent job postings in operations, and a new depot announcement. Sources are linked below.'], ['Rep', 'Draft two opening messages.'], ['Agent', 'Two drafts are ready for your review. Neither has been sent.']],
    faq: [['Does the agent send messages for us?', 'No. It prepares research and drafts. A person reviews and sends.'], ['What data does it use?', 'Public information and tools you already license, with source links. It does not gather private personal data.'], ['Can it promise more meetings?', 'No. We do not guarantee outcomes. We shorten research time and improve the context of each message.'], ['Is it compliant with email rules?', 'Compliance depends on your regions and your list. We build in opt-out handling. Confirm your obligations with your own advisor.'], ['How is it priced?', 'By number of accounts, signals and integrations. Request a quote.']],
    related: ['ai-lead-qualification', 'ai-business-intelligence', 'ai-workflow-automation'], industries: ['professional-services'],
  },
  {
    slug: 'ai-customer-support', brand: 'Customer Concierge', name: 'AI Customer Support', icon: 'bot',
    kw: 'AI customer support automation services', kw2: ['custom AI customer support chatbot', 'AI chatbot with human escalation', 'AI knowledge base chatbot development'],
    title: 'AI Customer Support Automation | Customer Concierge',
    desc: 'A support agent that answers from your approved help content and hands complex cases to your team with the full conversation. Request a quote.',
    h1: 'AI customer support automation with human escalation built in',
    def: 'AI customer support automation uses an agent to answer routine customer questions from your own help content and to prepare tickets for your team. Customer Concierge answers only from material you approve and passes anything uncertain, sensitive or urgent to a person.',
    problems: ['The same questions arrive again and again.', 'Customers wait for answers outside support hours.', 'New agents take time to learn where answers live.', 'Escalated tickets arrive without context.'],
    uses: ['Answer questions about orders, policies, setup and pricing you have published.', 'Collect details before creating a ticket.', 'Suggest replies for agents to review.', 'Route urgent or sensitive cases directly to a person.'],
    deliver: ['A knowledge base prepared from your documents and help pages.', 'A support agent on your website or helpdesk.', 'Escalation rules and a handover that includes the conversation.', 'A review dashboard of unanswered questions.', 'A plan to keep content up to date.'],
    how: [['Collect the content', 'We gather policies, FAQs and past answers you approve.'], ['Set boundaries', 'Define what the agent may answer and what it must pass on.'], ['Test with real questions', 'Your team tries common and awkward cases.'], ['Launch and improve', 'Unanswered questions show where content is missing.']],
    integ: ['Helpdesks such as Zendesk and Freshdesk', 'Website chat widget', 'Shopify and other store platforms where scoped', 'Email and Slack for handover'],
    does: ['Answers from approved content and shows its source.', 'Collects order or account details you specify.', 'Creates a ticket with context.', 'Escalates when unsure.'],
    doesnt: ['Does not invent policies or answers.', 'Does not issue refunds or change accounts unless a defined, approved action is built.', 'Does not handle complaints that need a person.'],
    safe: ['If the answer is not in your content, the agent says so and offers a person.', 'Customers can ask for a human at any time.', 'Sensitive topics trigger immediate handover.', 'Conversations are logged for review.'],
    benefits: [['Fewer repeat tickets', 'Routine questions are answered first.'], ['Faster first reply', 'Customers get an answer at once.'], ['Better handovers', 'Agents see the full conversation.'], ['Content gaps found', 'Unanswered questions guide updates.']],
    svc: 'knowledge-rag', pkg: 'knowledge-assistant',
    demo: [['Customer', 'What is your returns window?'], ['Agent', 'Our returns policy allows returns within the period stated in your returns page. I have linked it here. Would you like me to start a return request?'], ['Customer', 'My item arrived damaged.'], ['Agent', 'I am sorry about that. I will pass this to our team with the details so a person can help.']],
    faq: [['Will the chatbot make things up?', 'It is designed to answer only from content you approve and to say when it does not know. No system is perfect, so we test and review logs with you.'], ['Can it hand over to a person?', 'Yes. Handover rules are part of the build, and the person sees the whole conversation.'], ['Does it work with Shopify?', 'It can, where scoped. Order lookups require an integration, which we confirm at scoping.'], ['Which helpdesks does it support?', 'Common helpdesks can be connected. We confirm yours during scoping.'], ['How is it priced?', 'By content volume, channels and integrations. Request a quote.']],
    related: ['ai-whatsapp-agent', 'ai-document-processing', 'ai-workflow-automation'], industries: ['ecommerce'],
  },
  {
    slug: 'ai-whatsapp-agent', brand: 'Conversation Hub', name: 'AI WhatsApp Agent', icon: 'wa',
    kw: 'WhatsApp AI automation services', kw2: ['AI WhatsApp customer support agent', 'WhatsApp Business CRM integration', 'WhatsApp appointment booking automation'],
    title: 'WhatsApp AI Automation Services | Conversation Hub',
    desc: 'A WhatsApp Business agent that answers questions, captures leads, books appointments and syncs with your CRM, with handover to your team. Get a quote.',
    h1: 'WhatsApp AI automation for support, leads and bookings',
    def: 'WhatsApp AI automation connects an agent to your WhatsApp Business number so customers can ask questions, book or leave details in a chat they already use. Conversation Hub follows WhatsApp’s business messaging rules and passes complex chats to your team.',
    problems: ['Messages pile up in one phone or shared inbox.', 'Replies are slow outside working hours.', 'Leads from WhatsApp never reach the CRM.', 'Staff re-type the same answers.'],
    uses: ['Answer common questions in chat.', 'Capture lead details and push them to the CRM.', 'Book and confirm appointments.', 'Send approved updates and reminders where WhatsApp rules allow.'],
    deliver: ['A WhatsApp Business API setup guided with you.', 'A conversation flow and approved message templates.', 'An agent that answers from content you provide.', 'CRM sync for every new contact and lead.', 'A shared inbox view for your team.'],
    how: [['Set up the number', 'We help connect a WhatsApp Business account through an approved provider.'], ['Design the chat', 'Greeting, questions, answers and handover rules.'], ['Submit templates', 'Message templates are prepared for approval where required.'], ['Go live', 'The agent replies. Your team takes over when needed.']],
    integ: ['WhatsApp Business Platform through an approved provider', 'CRMs such as GoHighLevel, HubSpot, Salesforce, Follow Up Boss, KvCore, Chime, Pipedrive and Zoho', 'Calendars for booking', 'Shared inbox or helpdesk'],
    does: ['Replies to inbound chats from approved content.', 'Captures contact and lead details.', 'Books appointments.', 'Hands over to a person on request.'],
    doesnt: ['Does not send marketing messages to people who have not opted in.', 'Does not bypass WhatsApp template and policy rules.', 'Does not guarantee message delivery or approval times set by the platform.'],
    safe: ['Opt-in and opt-out handling is part of the flow.', 'Customers can reach a person at any time.', 'Message templates follow the platform’s rules.', 'Chat history is stored where you direct it.'],
    benefits: [['Meet customers where they are', 'Chat on an app they already use.'], ['Quicker replies', 'Common questions are answered at once.'], ['No lost leads', 'Contacts reach the CRM.'], ['Shared workload', 'Your team handles the cases that need people.']],
    svc: 'conversational-voice-ai', pkg: 'ai-lead-assistant',
    demo: [['Customer', 'Do you have a slot this week?'], ['Agent', 'Yes. I have Wednesday 11:00 or Thursday 15:00. Which would you like?'], ['Customer', 'Thursday.'], ['Agent', 'Booked for Thursday at 15:00. I will message you a reminder.']],
    faq: [['Do I need the WhatsApp Business API?', 'For an automated agent, yes. We guide the setup through an approved provider. Provider fees and WhatsApp conversation charges are separate and set by those providers.'], ['Can it message customers first?', 'Only with the opt-in and approved templates WhatsApp requires.'], ['Does it connect to my CRM?', 'Yes, where scoped. HubSpot is a common choice. We confirm yours at scoping.'], ['Can a person take over a chat?', 'Yes. Handover is built into the flow.'], ['How is it priced?', 'By channels, flows and integrations. Platform fees are separate. Request a quote.']],
    related: ['ai-customer-support', 'ai-appointment-booking', 'ai-lead-qualification'], industries: ['ecommerce', 'home-services'],
  },
  {
    slug: 'ai-workflow-automation', brand: 'FlowEngine', name: 'AI Workflow Automation', icon: 'route',
    kw: 'AI workflow automation services', kw2: ['custom n8n automation services', 'AI CRM workflow automation', 'custom API workflow integration'],
    title: 'AI Workflow Automation Services | FlowEngine',
    desc: 'Custom AI workflow automation across your CRM, email, forms and internal tools, with approvals and logs. n8n, APIs and AI steps. Request a quote.',
    h1: 'AI workflow automation services, built around your tools',
    def: 'AI workflow automation connects the tools you already use and adds AI steps where judgment is useful, such as reading an email, classifying a request or drafting a reply, with human approval where it matters. FlowEngine is built to your process, using platforms such as n8n and direct API integrations.',
    problems: ['Staff copy data between systems by hand.', 'Requests wait in inboxes for someone to triage them.', 'Processes depend on one person who knows the steps.', 'Off-the-shelf automations break on exceptions.'],
    uses: ['Route form and email requests to the right owner.', 'Update CRM and spreadsheet records automatically.', 'Generate drafts, summaries and reports from incoming data.', 'Trigger approvals and reminders.'],
    deliver: ['A written process map before building.', 'Workflows built and tested against your real cases.', 'Error handling, retries and alerts.', 'Approval steps for actions that need a person.', 'Documentation so your team can maintain it.'],
    how: [['Map the process', 'We document each step, system and exception.'], ['Choose the tools', 'n8n, direct APIs or your existing platform, whichever suits.'], ['Build and test', 'We run real examples and edge cases.'], ['Hand over', 'You receive documentation, logs and an alert path for failures.']],
    integ: ['n8n and API-based integrations', 'CRMs, accounting and ERP tools where an API exists', 'Email, forms, spreadsheets and Slack', 'Language models for classification and drafting'],
    does: ['Moves and transforms data between systems.', 'Classifies and drafts using AI where useful.', 'Waits for approval on defined steps.', 'Logs each run and alerts on failure.'],
    doesnt: ['Does not automate a process nobody has defined.', 'Does not connect to systems without an API or export unless scoped as custom work.', 'Does not remove the need to monitor automations.'],
    safe: ['High-impact steps need human approval.', 'Every run is logged.', 'Credentials are stored in the platform’s secure store, not in code.', 'Failures alert a named person.'],
    benefits: [['Less manual entry', 'Data moves without re-typing.'], ['Faster handling', 'Requests are triaged on arrival.'], ['Fewer errors', 'Same steps every time.'], ['Documented process', 'No single point of knowledge.']],
    svc: 'business-process-automation', pkg: 'workflow-automation',
    demo: [['Incoming email', 'A customer asks for a quote revision.'], ['Workflow', 'Classified as a quote change, matched to the CRM deal, summary posted to the owner.'], ['Owner', 'Approves the drafted reply.'], ['Workflow', 'Reply sent and the CRM note saved.']],
    faq: [['Do you only use n8n?', 'No. n8n is a common choice. We also use direct API integrations or your existing platform when that suits better.'], ['Can you connect to our ERP?', 'Where the ERP has an API or export, yes. We confirm what is possible at scoping.'], ['What happens when an automation fails?', 'It retries where safe, logs the failure and alerts a named person.'], ['Can we edit the workflows later?', 'Yes. You receive documentation, and we can support changes.'], ['How is it priced?', 'By workflow count and complexity. See the related published service price below or request a quote.']],
    related: ['ai-document-processing', 'ai-lead-qualification', 'ai-business-intelligence'], industries: ['professional-services', 'ecommerce'],
  },
  {
    slug: 'ai-document-processing', brand: 'Document Intelligence', name: 'AI Document Processing', icon: 'doc',
    kw: 'AI document processing services', kw2: ['AI invoice data extraction services', 'automated PDF data extraction', 'AI document processing for accounting firms'],
    title: 'AI Document Processing Services | Document Intelligence',
    desc: 'Extract data from invoices, forms and PDFs, check it against your rules and send it to your systems. Human review for exceptions. Get a quote.',
    h1: 'AI document processing services for invoices, forms and PDFs',
    def: 'AI document processing reads documents such as invoices, forms and contracts, extracts the fields you need, checks them against your rules and sends clean data to your systems. Document Intelligence routes low-confidence results to a person for review.',
    problems: ['Staff key in invoice and form data by hand.', 'Documents arrive in many layouts.', 'Errors are found late, after data has moved on.', 'Month-end work piles up.'],
    uses: ['Extract invoice header and line-item data.', 'Classify incoming documents by type.', 'Check totals and required fields.', 'Push approved data to accounting or a database.'],
    deliver: ['A field list agreed with you for each document type.', 'An extraction and classification pipeline.', 'Validation rules and a confidence threshold.', 'A review screen for exceptions.', 'Export to your accounting tool or database.'],
    how: [['Sample your documents', 'We review real examples across suppliers and formats.'], ['Define the fields', 'Agree what to extract and how to validate it.'], ['Build and measure', 'We test accuracy on your samples and report it.'], ['Run with review', 'Low-confidence items go to a person. You approve the rest.']],
    integ: ['Accounting tools such as QuickBooks and Xero where an API exists', 'Email inboxes and shared folders', 'Cloud storage', 'Databases and spreadsheets'],
    does: ['Extracts defined fields and classifies documents.', 'Flags missing or inconsistent values.', 'Sends reviewed data to your system.', 'Keeps a link from each value to its source document.'],
    doesnt: ['Does not guarantee perfect accuracy on poor scans or unusual layouts.', 'Does not approve payments.', 'Does not remove the need for review on low-confidence results.'],
    safe: ['A person reviews exceptions before data is posted.', 'Source documents are linked to every extracted value.', 'Documents are stored only where you direct.', 'Accuracy is measured on your samples before launch.'],
    benefits: [['Less keying', 'Data is extracted for you.'], ['Earlier error detection', 'Validation runs before posting.'], ['Traceable data', 'Each value links to its source.'], ['Faster month-end', 'Backlogs shrink.']],
    svc: 'document-intelligence', pkg: 'document-intelligence-pilot',
    demo: [['Document', 'A supplier invoice arrives by email as a PDF.'], ['Agent', 'Extracts supplier, date, totals and lines, and checks the totals add up.'], ['Reviewer', 'One field has low confidence and is shown beside the PDF for a quick check.'], ['Agent', 'After approval, the data is sent to the accounting system.']],
    faq: [['How accurate is AI invoice extraction?', 'It depends on document quality and layout variety. We measure accuracy on your own samples before launch and route low-confidence results to a person.'], ['Can it handle scanned documents?', 'Often yes, with OCR. Very poor scans may need review.'], ['Does it work for accounting firms?', 'Yes. Firms use extraction for client documents. Each client’s formats are tested during scoping.'], ['Where is data stored?', 'Where you direct. We confirm storage and access during scoping.'], ['What does it cost?', 'The published Document Intelligence service has a starting price shown below. Your quote depends on document types and volume.']],
    related: ['ai-workflow-automation', 'ai-business-intelligence', 'ai-customer-support'], industries: ['professional-services'],
  },
  {
    slug: 'ai-employee-onboarding', brand: 'TeamLaunch', name: 'AI Employee Onboarding', icon: 'user',
    kw: 'AI employee onboarding automation', kw2: ['automated employee onboarding services', 'employee document collection automation', 'internal company knowledge chatbot'],
    title: 'AI Employee Onboarding Automation | TeamLaunch',
    desc: 'Automate new-hire checklists, document collection and first-week questions with an internal assistant. HR approves the steps that matter. Request a quote.',
    h1: 'AI employee onboarding automation for small and growing teams',
    def: 'AI employee onboarding automation handles the routine parts of bringing someone new into a company: checklists, document collection, account requests and first-week questions. TeamLaunch keeps HR and managers in control of approvals and personal moments.',
    problems: ['New-hire tasks live in scattered emails and spreadsheets.', 'Documents arrive late or incomplete.', 'Managers forget IT, access or training steps.', 'New staff ask the same questions of whoever is nearby.'],
    uses: ['Trigger a role-specific checklist when an offer is accepted.', 'Collect and chase required documents.', 'Request accounts and equipment from IT.', 'Answer policy and how-to questions from internal content.'],
    deliver: ['Onboarding workflows per role or department.', 'Document collection with reminders.', 'An internal assistant over your handbook and policies.', 'A tracker showing who has completed what.', 'Handover points where HR or managers step in.'],
    how: [['Map your onboarding', 'We list the steps, owners and documents for each role.'], ['Prepare the content', 'Handbook and policy material is cleaned and approved.'], ['Build and test', 'Run through with HR using a sample new hire.'], ['Launch and adjust', 'Track stuck steps and update the content.']],
    integ: ['HR systems with an API', 'Email, calendar and Slack or Teams', 'Cloud storage for documents', 'IT ticketing for access requests'],
    does: ['Starts checklists and reminders automatically.', 'Collects documents and flags gaps.', 'Answers questions from approved internal content.', 'Alerts HR when something is stuck.'],
    doesnt: ['Does not make hiring decisions.', 'Does not give employment-law advice.', 'Does not replace welcome conversations with a manager.'],
    safe: ['Personal and employment documents are access-controlled.', 'HR approves sensitive steps.', 'The assistant answers only from approved content and escalates the rest.', 'Employment data rules differ by country; confirm yours with your own advisor.'],
    benefits: [['Consistent first weeks', 'Every hire follows the same steps.'], ['Less chasing', 'Reminders go out automatically.'], ['HR time back', 'Routine questions are answered.'], ['Visibility', 'One view of onboarding progress.']],
    svc: 'knowledge-rag', pkg: 'knowledge-assistant',
    demo: [['New hire', 'Where do I find the expense policy?'], ['Assistant', 'The expense policy is in the handbook under Finance. I have linked the page. Do you want the submission steps?'], ['New hire', 'Yes.'], ['Assistant', 'Here are the steps from the handbook. If your case is unusual, I can pass it to HR.']],
    faq: [['Can AI replace our HR onboarding?', 'No. It handles routine tasks and questions. HR and managers keep decisions and personal contact.'], ['What documents can it collect?', 'Any you define, such as ID checks, tax forms and signed policies. Handling rules depend on your region and advisor.'], ['Does it work with our HR system?', 'If the system has an API, often yes. We confirm at scoping.'], ['Is employee data safe?', 'We design access controls and storage with you. We do not claim certifications we have not been audited for.'], ['How is it priced?', 'By roles, content and integrations. Request a quote.']],
    related: ['ai-workflow-automation', 'ai-customer-support', 'ai-document-processing'], industries: ['professional-services'],
  },
  {
    slug: 'ai-business-intelligence', brand: 'InsightEngine', name: 'AI Business Intelligence', icon: 'chart',
    kw: 'AI business reporting automation', kw2: ['automated executive reporting', 'AI management reporting assistant', 'natural language business data analytics'],
    title: 'AI Business Reporting Automation | InsightEngine',
    desc: 'Automate weekly and monthly business reports from your own data, with plain-language summaries and questions answered over your numbers. Request a quote.',
    h1: 'AI business reporting automation from your own data',
    def: 'AI business reporting automation pulls figures from your systems on a schedule, builds the report and writes a plain-language summary of what changed. InsightEngine also lets managers ask questions about their data in everyday language, using your approved definitions.',
    problems: ['Reports are rebuilt by hand every week or month.', 'Numbers differ between spreadsheets and systems.', 'Managers wait on one analyst for answers.', 'Dashboards show data but not what it means.'],
    uses: ['Weekly sales or operations summaries.', 'Monthly management packs.', 'Variance notes for finance reviews.', 'Ask-a-question access to approved data.'],
    deliver: ['Agreed metric definitions for each report.', 'Data connections to your sources.', 'Scheduled reports in your format.', 'Written summaries with the numbers referenced.', 'A question interface limited to the data you approve.'],
    how: [['Define the metrics', 'We write down each figure and how it is calculated.'], ['Connect the data', 'Sources are read through approved access.'], ['Build the report', 'Layout, charts and summary text are reviewed with you.'], ['Schedule and review', 'Reports go out on schedule, with spot checks.']],
    integ: ['Spreadsheets and databases', 'CRM and accounting tools with an API', 'Analytics exports', 'Email and Slack for delivery'],
    does: ['Builds recurring reports from your data.', 'Writes summaries that cite the underlying figures.', 'Answers questions within approved datasets.', 'Flags unusual changes you define.'],
    doesnt: ['Does not fix poor underlying data.', 'Does not forecast with guaranteed accuracy.', 'Does not replace an analyst’s judgment on decisions.'],
    safe: ['Metric definitions are written and approved.', 'Access follows existing permissions.', 'Summaries show the numbers so they can be checked.', 'Executive reports can be set to require human review before distribution.'],
    benefits: [['Time back each period', 'Reports build themselves.'], ['One set of definitions', 'Fewer disputes about numbers.'], ['Faster answers', 'Managers ask directly.'], ['Context with the data', 'Summaries explain the change.']],
    svc: 'custom-ai-integrations', pkg: 'ai-integration-sprint',
    demo: [['Manager', 'How did new inquiries compare with last month?'], ['Assistant', 'Inquiries rose against last month. The increase came from website forms. The figures and the query behind them are shown below.'], ['Manager', 'Add this to the Monday summary.'], ['Assistant', 'Added. The next summary will include it.']],
    faq: [['What data can it use?', 'Data you connect and approve: databases, spreadsheets and tools with an API.'], ['Will the summary be accurate?', 'It cites the underlying figures so they can be checked, and we test against your known numbers. Review is recommended for high-stakes reports.'], ['Is this a dashboard?', 'It can include one. The main value is a written explanation and the ability to ask questions.'], ['Who can see the data?', 'Access follows the permissions you set.'], ['How is it priced?', 'By data sources and reports. Request a quote.']],
    related: ['ai-workflow-automation', 'ai-document-processing', 'ai-sales-development'], industries: ['professional-services'],
  },
];

export const byslug = Object.fromEntries(products.map((p) => [p.slug, p]));

export const partners = {
  title: 'White Label AI Automation Services | Partner Program',
  desc: 'Partner with eXPRTSOL to deliver AI agents and automation under your brand. We build, you own the client relationship. Request partner terms.',
  h1: 'White label AI automation services for agencies and consultancies',
  def: 'A white label AI partnership means eXPRTSOL builds and maintains AI agents and automations that you deliver to your own clients under your brand. You own the client relationship. We do the engineering.',
  who: ['Marketing, web and creative agencies adding AI services.', 'IT and managed-service providers extending their offer.', 'Consultancies that scope AI work but need a build team.', 'Software firms that need extra engineering capacity.'],
  offer: ['Voice, chat and WhatsApp agents.', 'Workflow automation with n8n and APIs.', 'Document processing and knowledge assistants.', 'Custom AI integrations built to your client’s systems.'],
  how: [['Intro call', 'We learn your clients and the services you want to add.'], ['Scope together', 'You bring a client need. We prepare a written scope and price.'], ['We build', 'Our engineers build and test. You review at each stage.'], ['You deliver', 'We hand over under your brand and can stay as your support partner.']],
  terms: ['Partner pricing and any minimum commitment are agreed in writing. We have not published a fixed rate card.', 'A confidentiality agreement is available before you share client details.', 'Ownership of code and data is set in the agreement for each project.', 'We do not use your client’s name in marketing without written consent.'],
  faq: [['What does white label mean here?', 'You sell the AI service under your brand. eXPRTSOL builds it and stays in the background unless you want to name us.'], ['Do partners get a discount?', 'Partner pricing is agreed per arrangement. Request terms and we respond in writing.'], ['Who supports the client after launch?', 'You can handle first-line support and use us for engineering support, or we can support the client under your brand. This is agreed in advance.'], ['Can we see a sample before committing?', 'We can share a scoped proposal for a real client need. We do not publish client work without consent.'], ['Is there a revenue-share model?', 'Not as a standard offer. Arrangements are discussed individually.']],
};

export const industries = [
  {
    slug: 'home-services', name: 'Home Services', icon: 'building',
    kw: 'AI answering service for HVAC companies', kw2: ['AI receptionist for plumbers', 'AI appointment booking for roofing companies'],
    title: 'AI Answering Service for HVAC and Home Services',
    desc: 'AI call answering and booking for HVAC, plumbing and roofing companies. Capture every call, qualify the job and book the visit. Request a quote.',
    h1: 'AI answering and booking for HVAC, plumbing and roofing companies',
    def: 'Home service businesses lose work when a call goes unanswered while the team is on a roof or under a sink. An AI answering agent can pick up, ask the job questions, book a visit and send the dispatcher a summary.',
    pains: ['Calls come while technicians are on site.', 'Emergency and routine requests need different handling.', 'Estimate requests wait until the next morning.', 'Dispatchers re-ask questions the caller already answered.'],
    flow: [['Answer', 'The agent answers and identifies the type of job.'], ['Triage', 'Emergency keywords route to an on-call person at once.'], ['Collect', 'Address, issue, urgency and access details are recorded.'], ['Book', 'A visit is booked into the right technician’s calendar.'], ['Hand off', 'The dispatcher receives a one-paragraph summary.']],
    products: ['ai-voice-receptionist', 'ai-appointment-booking', 'ai-lead-qualification'],
    limits: ['The agent does not diagnose faults or give safety advice. Safety-related calls go to a person.', 'Service-area and pricing rules are set by you.', 'Emergency routing rules are tested before launch.'],
    faq: [['Is there an AI answering service for HVAC businesses?', 'Yes. An AI agent can answer calls for HVAC, plumbing and roofing companies, ask what the problem is, record the address and urgency, book a visit and send your dispatcher a summary. Emergency rules are set by you and tested before launch.'], ['How much does an AI answering service cost?', 'Pricing differs by vendor. For ours, see the AI voice receptionist page for setup and monthly prices, and the cost guide for what to compare.'], ['Can the AI answer after hours for emergencies?', 'It can recognize defined emergency situations and route them to your on-call person. You set and approve those rules.'], ['Will it quote prices?', 'Only if you give it approved pricing. Many firms prefer it to book an estimate instead.'], ['Does it work with our scheduling software?', 'Through calendar or API connections, where available. We confirm at scoping.']],
  },
  {
    slug: 'ecommerce', name: 'E-commerce', icon: 'cube',
    kw: 'AI customer support for Shopify stores', kw2: ['WhatsApp customer support for online stores', 'AI chatbot with human escalation'],
    title: 'AI Customer Support for Shopify and E-commerce',
    desc: 'AI support for online stores: order questions, returns policy and product help from your own content, with a handover to your team. Request a quote.',
    h1: 'AI customer support for Shopify and e-commerce stores',
    def: 'Online stores get the same questions every day: where is my order, how do returns work, does this fit. An AI support agent answers from your policies and catalog, and passes anything unusual to your team with the conversation attached.',
    pains: ['Order-status questions fill the inbox.', 'Support is quiet overnight in a customer’s time zone.', 'Returns and shipping policy questions repeat.', 'Seasonal peaks overwhelm a small team.'],
    flow: [['Ask', 'The customer asks on your site or WhatsApp.'], ['Look up', 'With an integration, the agent checks order status.'], ['Answer', 'It replies from your policy and product content.'], ['Escalate', 'Damaged goods, disputes and refunds go to a person.'], ['Record', 'The conversation is logged on the ticket.']],
    products: ['ai-customer-support', 'ai-whatsapp-agent', 'ai-workflow-automation'],
    limits: ['The agent does not issue refunds unless an approved action is built.', 'Order lookup needs an integration with your store platform.', 'Product advice is limited to the catalog content you provide.'],
    faq: [['Can AI handle customer support for a Shopify store?', 'It can answer common questions such as order status, delivery and returns policy from your approved information, and hand anything else to your team. Refunds and exceptions stay with a person unless you set the rules.'], ['Does it integrate with Shopify?', 'It can, where scoped. Order lookup needs a store integration, which we confirm at scoping.'], ['Can it handle returns?', 'It can explain the policy and collect details. Approval of a return stays with your team unless you define otherwise.'], ['Will it work in other languages?', 'Language support is scoped per project. Confirm the languages you need at scoping.']],
  },
  {
    slug: 'professional-services', name: 'Accounting and Professional Services', icon: 'doc',
    kw: 'AI document processing for accounting firms', kw2: ['AI intake automation for professional services', 'AI client onboarding for accountants'],
    title: 'AI Document Processing for Accounting Firms',
    desc: 'AI for accounting and professional services firms: client intake, document extraction and routine reporting, with human review at every key step.',
    h1: 'AI document processing and intake for accounting and professional services firms',
    def: 'Accounting and professional services firms handle a steady stream of client documents and repeat questions. AI can read and sort documents, collect missing items, prepare reports and answer routine client questions, while professionals review the work.',
    pains: ['Clients send documents by email in every format.', 'Staff chase missing items by hand.', 'Month-end and deadline weeks create bottlenecks.', 'Routine client questions interrupt billable work.'],
    flow: [['Receive', 'Documents arrive by email or upload.'], ['Classify', 'Each document is identified and filed.'], ['Extract', 'Defined fields are read and checked.'], ['Review', 'A professional reviews exceptions.'], ['Report', 'Approved data feeds the client’s file or report.']],
    products: ['ai-document-processing', 'ai-employee-onboarding', 'ai-business-intelligence'],
    limits: ['The agent does not give tax, legal or financial advice.', 'Professionals remain responsible for the work product.', 'Client data handling follows your engagement terms and local rules; confirm with your own advisor.'],
    faq: [['How does AI document processing work for accounting firms?', 'Documents arrive by email or upload. The agent reads each one, extracts the fields you need, checks them against your rules and sends clean records to your accounting tool. Anything uncertain waits in a review queue for a person.'], ['Which AI is best for document processing?', 'It depends on your documents, volume and tools. We test on your own samples before agreeing to build, so the choice rests on measured accuracy and not on a brand name.'], ['Can AI prepare tax or accounting work?', 'It can extract and organize data. Professional judgment and sign-off stay with your team.'], ['Is client data secure?', 'We design access and storage with you. We do not claim certifications we do not hold.'], ['Which accounting tools can it connect to?', 'Tools with an API or export, confirmed at scoping.']],
  },
];
export const indBySlug = Object.fromEntries(industries.map((i) => [i.slug, i]));

// ---------- pricing (supplied by the owner on 2026-12-02: Starter column) ----------
// Starter = the owner's table. Standard, Advanced and Premium are proposed multiples, pending owner approval.
// All figures are starting points. A written scope confirms the final price. Platform fees (telephony, WhatsApp, model usage) are separate.
const PRICE = {
  'ai-voice-receptionist': [499, 149], 'ai-appointment-booking': [699, 199], 'ai-lead-qualification': [999, 249], 'ai-sales-development': [1499, 299],
  'ai-customer-support': [799, 199], 'ai-whatsapp-agent': [699, 149], 'ai-workflow-automation': [1499, 299], 'ai-document-processing': [1999, 399],
  'ai-employee-onboarding': [1499, 299], 'ai-business-intelligence': [2499, 499],
};
const UNIT = { 'ai-voice-receptionist': 'phone line', 'ai-appointment-booking': 'booking channel', 'ai-lead-qualification': 'lead source', 'ai-sales-development': 'target list', 'ai-customer-support': 'support channel', 'ai-whatsapp-agent': 'WhatsApp number', 'ai-workflow-automation': 'workflow', 'ai-document-processing': 'document type', 'ai-employee-onboarding': 'role template', 'ai-business-intelligence': 'recurring report' };
const setupRound = (v) => Math.round(v / 100) * 100 - 1, monthRound = (v) => Math.round(v / 10) * 10 - 1;
const MULT = [[1, 1], [1.6, 1.6], [2.6, 2.5], [4, 4]];
export const TIER_NAMES = ['Starter', 'Standard', 'Advanced', 'Premium'];
export const tiersOf = (slug) => {
  const [s, m] = PRICE[slug], u = UNIT[slug];
  const items = [
    [`1 ${u}`, '1 integration', 'The core flow, built and tested with you', 'Monthly review call'],
    [`Up to 2 ${u}s`, 'Up to 3 integrations', 'Custom wording, rules and escalation paths', 'Fortnightly tuning of the flow'],
    [`Up to 4 ${u}s`, 'Up to 6 integrations', 'Custom reporting and approval steps', 'Weekly review and priority fixes'],
    [`${u[0].toUpperCase() + u.slice(1)}s scoped to your business`, 'Custom integrations built to your systems', 'A named engineer on your account', 'Support terms written into your agreement'],
  ];
  const fit = ['One flow, one connection. A clean way to start.', 'More channels and rules for a busy team.', 'Several teams or locations, with reporting.', 'Larger or more complex operations, scoped together.'];
  return MULT.map((k, i) => { const setup = i ? setupRound(s * k[0]) : s, monthly = i ? monthRound(m * k[1]) : m; return { name: TIER_NAMES[i], fit: fit[i], items: items[i], setup, monthly, first: setup + monthly }; });
};
export const starter = (slug) => tiersOf(slug)[0];
export const PRICE_NOTE = 'Setup is paid once. The monthly retainer covers hosting, monitoring, maintenance and support. Third-party platform charges, such as phone minutes, WhatsApp conversation fees and language-model usage, are billed by those providers and are not included. A written scope confirms the final price before work starts.';

// ---------- short card text and animation content ----------
const EXTRA = {
  'ai-voice-receptionist': { blurb: 'Answers every call, asks your intake questions and books the visit.', viz: { t: 'chat', voice: true, lines: [['me', 'Hi, my air conditioner stopped cooling. Can someone come tomorrow?'], ['ai', 'Sorry to hear that. What is the address, and is the unit not cooling or not starting?'], ['ai', 'I can book tomorrow between 10 and noon. Shall I confirm?'], ['ok', 'Booked. Summary and details sent to your dispatcher.']] },
    story: [['A call comes in', 'The agent answers in your wording, day or night.'], ['It asks your questions', 'Name, address, issue and urgency, the same way every time.'], ['It books the visit', 'It offers only slots that are free in your calendar.'], ['Your team gets the summary', 'A written note lands in your CRM. A person takes over when needed.']] },
  'ai-appointment-booking': { blurb: 'Books, confirms, reschedules and reminds, straight into your calendar.', viz: { t: 'cal' },
    story: [['It reads your calendar', 'Busy and free time come from your live calendar, not a copy.'], ['It offers real slots', 'Only times that fit your rules, staff and buffers.'], ['The customer picks one', 'Booked and confirmed in the same conversation.'], ['Reminders and updates', 'A reminder goes out on time and the CRM is updated.']] },
  'ai-lead-qualification': { blurb: 'Asks the right questions, scores the lead and routes it to the right person.', viz: { t: 'score' },
    story: [['A new inquiry arrives', 'From a form, chat or email, it is picked up at once.'], ['It asks your questions', 'Need, location, timing and budget, in plain words.'], ['It scores against your rules', 'Fit is shown with the reason, using criteria you approved.'], ['It routes and alerts', 'The right person is told, with a summary on the record.']] },
  'ai-sales-development': { blurb: 'Researches target accounts and drafts outreach for your reps to approve.', viz: { t: 'signals' },
    story: [['Pick a target account', 'From the profile of customers you want.'], ['Watch for signals', 'Hiring, new locations or leadership changes you defined.'], ['Prepare the brief', 'A one-page summary with source links for each fact.'], ['A person approves', 'Drafts wait for your rep. Nothing is sent automatically.']] },
  'ai-customer-support': { blurb: 'Answers from your approved help content and hands over what it cannot.', viz: { t: 'chat', browser: true, lines: [['me', 'What is your returns window?'], ['ai', 'Our returns page covers that. I have linked it here. <em>[1]</em>'], ['me', 'My item arrived damaged.'], ['flag', 'I am passing this to our team with the details, so a person can help.']] },
    story: [['A customer asks', 'On your website or helpdesk, at any hour.'], ['It answers from your content', 'Only from material you approved, with the source shown.'], ['It knows its limits', 'Damage, disputes and sensitive topics go to a person.'], ['Your team gets context', 'The whole conversation arrives on the ticket.']] },
  'ai-whatsapp-agent': { blurb: 'Replies in WhatsApp, captures leads, books visits and syncs to your CRM.', viz: { t: 'wa' },
    story: [['A customer messages you', 'On the WhatsApp number they already use.'], ['The agent replies', 'From content you approved, in your tone.'], ['It books or captures', 'A slot is booked or the lead details are collected.'], ['Saved to your CRM', 'Your team sees the chat and can take over any time.']] },
  'ai-workflow-automation': { blurb: 'Connects your tools and adds AI steps, with approvals where they matter.', viz: { t: 'flow', nodes: ['Email arrives', 'AI classifies it', 'CRM updated', 'Owner approves', 'Reply sent'] },
    story: [['A request arrives', 'An email, form or message starts the workflow.'], ['AI reads and sorts it', 'It classifies the request and drafts a reply.'], ['Systems stay in sync', 'The CRM and sheets are updated for you.'], ['A person approves', 'High-impact steps wait for a yes. Every run is logged.']] },
  'ai-document-processing': { blurb: 'Reads invoices and forms, checks the data and sends it to your systems.', viz: { t: 'docs' },
    story: [['A document arrives', 'By email or upload, in any common layout.'], ['Fields are extracted', 'Supplier, dates, totals and line items.'], ['Checks catch problems', 'Totals that do not add up go to a reviewer.'], ['Approved data is exported', 'Every value links back to its source document.']] },
  'ai-employee-onboarding': { blurb: 'Runs new-hire checklists, collects documents and answers first-week questions.', viz: { t: 'check' },
    story: [['An offer is accepted', 'A role-specific checklist starts by itself.'], ['Documents are requested', 'Reminders go out until nothing is missing.'], ['Access is requested', 'IT and managers receive their tasks.'], ['Questions are answered', 'From approved policy content, with HR as the backstop.']] },
  'ai-business-intelligence': { blurb: 'Builds recurring reports from your data and explains what changed.', viz: { t: 'dash' },
    story: [['Connect your data', 'Spreadsheets, databases and tools you approve.'], ['Define the metrics', 'Each figure and how it is calculated, written down.'], ['Build the report', 'Charts and a plain-language summary that cites the numbers.'], ['Ask questions', 'Managers ask in everyday words, within approved data.']] },
};
// Questions people actually ask on Google (People Also Ask, checked 2026-12-21). Answers stay factual and avoid unproven claims.
const PAA = {
  'ai-voice-receptionist': [
    ['How much does an AI voice receptionist cost?', 'Prices vary a lot because vendors bill differently: per minute, per seat, per outcome, or a setup fee plus a monthly service. Ours is a setup fee plus a monthly retainer, listed above. Phone and model charges are separate. Our cost guide shows how to compare quotes at your own call volume.'],
    ['Can an AI receptionist replace a human receptionist?', 'It can answer calls, ask your intake questions, book visits and pass a summary to your team, including outside office hours. It does not replace judgment. Callers who ask for a person, or whose request is unclear, go to your staff.'],
  ],
  'ai-lead-qualification': [
    ['How do you qualify leads with AI?', 'You write the criteria, such as budget, timing and need. The agent asks those questions in the channel the lead used, records the answers, scores them against your rules and routes the lead to the right person. A person decides what happens next.'],
    ['What is AI lead qualification for real estate?', 'The same idea applied to buyers and sellers: what they want, where, by when and how they plan to pay. The result goes to the agent as a short summary with a reason for the score.'],
  ],
  'ai-workflow-automation': [
    ['What are AI workflow automation services?', 'A provider designs, builds and maintains automated steps between the tools you already use, for example moving a form entry into your CRM, creating a task and sending a confirmation. AI is used where a step needs reading or writing text. Rules handle the rest.'],
    ['Which business process should I automate first?', 'Pick a repeated task with a clear start, a clear finish and a cost you can measure, such as hours spent copying data. A written scope confirms what is automated and what stays manual.'],
  ],
  'ai-document-processing': [
    ['Can AI process documents for an accounting firm?', 'It can read invoices, receipts and statements, pull out the fields you choose and send the result to your accounting tool. Low-confidence items go to a person to review. We measure accuracy on your own samples before launch.'],
    ['How accurate is AI document processing?', 'It depends on document quality and how varied the layouts are. We test on your documents and agree an acceptance level in writing. No system is error-free, so a review step is part of the design.'],
  ],
  'ai-customer-support': [
    ['Can AI answer customer support questions for a small business?', 'Yes, for questions your approved material answers, such as opening hours, delivery, returns and how to book. Anything it cannot answer, or any upset customer, is passed to a person with the conversation attached.'],
  ],
  'ai-business-intelligence': [
    ['Can AI build business reports automatically?', 'It can refresh a recurring report from the data sources you approve, explain what changed in plain language and show the figures it used. Each metric and how it is calculated is written down first.'],
  ],
};
for (const p of products) {
  Object.assign(p, EXTRA[p.slug]);
  { const base = p.desc.replace(/ ?(Request a quote|Get a quote)\.$/, '').trim(), d = (n) => '$' + n.toLocaleString('en-US');
    const opts = [` From ${d(starter(p.slug).setup)} setup, ${d(starter(p.slug).monthly)}/mo.`, ` From ${d(starter(p.slug).setup)} + ${d(starter(p.slug).monthly)}/mo.`, ` Plans from ${d(starter(p.slug).setup)}.`];
    p.desc = base + (opts.find((o) => base.length + o.length >= 140 && base.length + o.length <= 160) || opts[1]); }
  p.price = starter(p.slug);
  p.faq = p.faq.concat(PAA[p.slug] || []);
  // the "what does it cost" answer now states real prices
  const price = `${'$' + p.price.setup.toLocaleString('en-US')} setup and ${'$' + p.price.monthly.toLocaleString('en-US')} a month`;
  p.faq = p.faq.map((f) => /cost|priced/i.test(f[0]) ? [f[0], `Starter begins at ${price}. Standard, Advanced and Premium add channels, integrations and support. Platform charges from phone, WhatsApp or model providers are separate. A written scope confirms the final price before work starts.`] : f);
}

export const hub = {
  title: 'AI Agents for Business: Plans and Pricing | eXPRTSOL',
  desc: 'Ten AI agents for business with clear setup and monthly pricing: voice receptionist, booking, lead qualification, support, WhatsApp, workflow and more.',
  h1: 'Ten AI agents for business, with clear setup and monthly pricing',
  def: 'Each agent is built around your business and your tools. You pay a one-time setup fee and a monthly retainer, and every agent comes in four levels: Starter, Standard, Advanced and Premium. Pick the one closest to your problem, or ask us which fits.',
  faq: [
    ['How is the pricing structured?', 'Each agent has a one-time setup fee and a monthly retainer. The first-month total is the setup fee plus one month. The retainer covers hosting, monitoring, maintenance and support.'],
    ['What are the four levels?', 'Starter is one channel and one integration. Standard, Advanced and Premium add channels, integrations, tuning and support. The exact scope for each is on every agent page.'],
    ['Are phone, WhatsApp and AI model costs included?', 'No. Charges from telephony, WhatsApp and language-model providers are billed by those providers. We estimate them in your written scope.'],
    ['Are these final prices?', 'They are starting prices. A written scope confirms what is included, what is not, and the final price before any work starts.'],
    ['Can I start with one agent and add others later?', 'Yes. The agents share a similar design, so adding a second one usually builds on the connections already made.'],
    ['Which agent should I choose first?', 'Start with the problem that costs you the most today, such as missed calls, slow replies or manual data entry. Book a call and we will help you choose.'],
  ],
};
