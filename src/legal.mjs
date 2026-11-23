// Legal pages. Written from what the site and the business actually do today (see AUDIT notes).
// Anything marked REVIEW in LEGAL-REVIEW.md is a business or legal decision for the owner and a lawyer.
// Keep these in step with reality: if analytics, a chatbot, a newsletter or a payment tool is added, update the pages first.
export const updated = '2026-11-22';
export const updatedLabel = '22 November 2026';
const E = 'info@exprtsol.com';

export const legal = {
  privacy: {
    title: 'Privacy Policy: How We Handle Your Data | eXPRTSOL',
    description: 'What eXPRTSOL collects when you contact us, why, who else sees it, how long we keep it and how to ask us to change or delete it.',
    h1: 'Privacy policy',
    intro: 'This page explains what happens to the details you give us. We keep it short on purpose. If anything is unclear, write to ' + E + ' and a person will answer.',
    sections: [
      { h: 'Who we are', p: ['eXPRTSOL (exprtsol.com) is an AI engineering and software studio that works from Pakistan and Kuala Lumpur, Malaysia, for international clients. We decide why and how the information described here is used, so under data protection laws such as the GDPR we are the controller.', 'Contact for anything in this policy: ' + E + '.'] },
      { h: 'What we collect', p: ['Only what you choose to send us, plus a few technical details that come with any website visit.'], ul: [
        'The inquiry form: name, business email, company, website, phone, region, the service you are interested in, your message, estimated budget, preferred contact method and your tick-box agreement.',
        'Which page you were on and any campaign tags in the link (for example utm_source), so we know which page the inquiry came from.',
        'Email, phone, WhatsApp and calendar bookings: whatever you write or say, and the contact details on the message or booking.',
        'Basic server logs kept by our hosting provider, such as IP address, browser type and the pages requested, used for security and to keep the site running.' ] },
      { h: 'What we do not collect', p: ['We do not run analytics, advertising pixels or tracking cookies on this website today. Fonts are served from our own site, not from a third party. If we add analytics later, we will update this page and the cookie policy first and ask for your consent where the law requires it.'] },
      { h: 'Why we use it, and our legal basis', ul: [
        'To reply to you, scope a project and send a proposal. Basis: steps you ask us to take before a contract, and our legitimate interest in answering business inquiries.',
        'To run a project we agree with you. Basis: performing that contract. Anything more detailed is covered in the written scope.',
        'To keep the site secure and stop spam, for example the hidden field that filters bots. Basis: legitimate interest.',
        'To keep records we need for accounting, tax and legal reasons. Basis: legal obligation.',
        'Where we rely on your consent, such as the tick box on the form, you can withdraw it at any time by emailing us. Withdrawing does not undo what we did before.' ] },
      { h: 'If we contacted you first', p: ['We sometimes email or message business contacts at companies that look like a fit for our services, using business contact details from public sources such as company websites and professional networks. We do this on the basis of legitimate interest and only for relevant business-to-business offers. Every message says who we are and how to opt out. If you tell us to stop, we stop and keep your address on a do-not-contact list so we do not write again. You can also ask where we found your details.'] },
      { h: 'Who else sees your information', p: ['We do not sell personal data or mailing lists. We share it only with services that help us run the business:'], ul: [
        'Netlify, which hosts this website and stores form submissions.',
        'Calendly, if you book a call. You go to their site and their privacy policy applies there.',
        'Email, messaging and phone providers we use to talk with you, including WhatsApp if you message us there.',
        'Professional advisers such as accountants or lawyers, and authorities where the law requires it.' ], p2: ['We choose providers that publish their own privacy terms. We do not control how they run their services, so please read theirs as well.'] },
      { h: 'Where your information goes', p: ['We work from Pakistan and Malaysia and our providers run systems in the United States and other countries. Your details may therefore be processed outside your own country. Where the law requires safeguards for transfers, we rely on the providers’ contractual terms and ask for the protections those laws describe.'] },
      { h: 'How long we keep it', p: ['We keep inquiry details for as long as we need them to answer you and, if a project starts, to deliver and support it. Inquiries that do not lead to a project are reviewed at least once a year and deleted when no longer useful, or sooner if you ask. Accounting records are kept for the period the law requires.'] },
      { h: 'Your choices and rights', p: ['Depending on where you live, you may have the right to see the information we hold about you, correct it, delete it, limit or object to how we use it, take a copy of it, and withdraw consent. People in the EU and UK can also complain to their local data protection authority. California residents have similar rights to know, delete and correct, and we do not sell or share personal information for advertising.', 'To use any of these rights, email ' + E + '. We will answer within a month and may need to confirm it is really you.'] },
      { h: 'Sensitive information', p: ['Please do not put sensitive documents or personal data such as health, financial account or government ID details into the inquiry form or into a first email. If a project needs them, we agree privacy controls in writing first and start with synthetic or sanitised samples.'] },
      { h: 'Security', p: ['We use reasonable technical and organisational measures: access limited to people who need it, encrypted connections to this site and to our hosting provider, and a short list of providers. No system is perfectly secure, so we cannot promise absolute security. We do not claim security certifications we have not been awarded.'] },
      { h: 'Children', p: ['This website is for businesses. It is not aimed at children under 18 and we do not knowingly collect their information.'] },
      { h: 'Changes to this policy', p: ['When we change this page we update the date at the top. If a change matters to you, such as a new tool that collects data, we will say so on the page that explains it.'] },
    ],
  },

  terms: {
    title: 'Terms and Conditions for Our Services | eXPRTSOL',
    description: 'How eXPRTSOL projects work: written scope, approval gates, payment, ownership, AI limits and responsibilities. Plain terms for starting a project.',
    h1: 'Terms and conditions',
    intro: 'These terms cover two things: using this website, and how a project with us starts. Every project then gets its own written scope, which controls if it differs from this page.',
    sections: [
      { h: 'Using this website', p: ['You may read and share this site for lawful business purposes. Please do not copy it to pass off as your own, try to break or overload it, or use it to send spam. We may change or remove content at any time.'] },
      { h: 'Prices, demos and what is not an offer', p: ['Prices on this site are starting points in US dollars for defined scopes. They are not a binding offer. A price becomes binding only when it is written in a proposal that we have sent and you have approved.', 'Demos and animations on this site use sample data to show how a workflow behaves. They are scripted illustrations, not live conversations with a real AI system and not results from a real client.'] },
      { h: 'How a project starts', ul: [
        'We agree a written scope first. It states what is included and excluded, the price, the timeline, any third-party costs and the acceptance criteria.',
        'Work is organised in approval gates. We do not move to the next stage until you have approved the last.',
        'A written proposal comes before any sensitive data is shared.',
        'Changes outside the agreed scope are quoted and approved in writing before we do them.' ] },
      { h: 'Payment', ul: [
        'Setup or project fees are paid before implementation starts, as set out in the scope.',
        'Monthly services, such as the AI Real Estate Lead Concierge, are billed in advance.',
        'Included usage resets monthly. Unused minutes do not roll over.',
        'Premium AI models, voices, international calling and other external usage that the scope names can cost extra.',
        'Cancellation and refund terms for each project are written into its scope.' ] },
      { h: 'Ownership', p: ['Code, documentation and access we build for you are handed over to you in writing, as stated in your scope. Third-party tools, libraries and services keep their own licences and terms. We may mention that we worked with you only if you agree.'] },
      { h: 'AI, accuracy and outcomes', ul: [
        'AI can be wrong. We design review queues, citations, clarifying questions and handoffs to a person so that mistakes are caught.',
        'We do not guarantee business outcomes. We agree measurable acceptance criteria instead.',
        'Nothing we build, and nothing on this site, is legal, medical, financial or valuation advice, and an AI system we build should not be relied on as such.',
        'Chat and voice assistants we build tell people at the start that they are speaking with an AI system, and offer a way to reach a person where the scope includes one.',
        'You are responsible for lawful use of what we deliver in your business, including call recording and calling consent, marketing consent and the rules that apply to your industry.' ] },
      { h: 'Your information and ours', p: ['How we handle personal data is in the privacy policy. If a project involves personal or regulated data, we agree privacy controls and, where needed, a data processing agreement in writing before that data is used. Information you mark as confidential stays confidential.'] },
      { h: 'Third-party services', p: ['Projects often use third-party platforms such as telephony, calendar, CRM or AI model providers. Their terms and charges apply, and they can change or become unavailable. We tell you which ones the scope depends on.'] },
      { h: 'Limits on our responsibility', p: ['We take care over our work and fix defects against the agreed acceptance criteria. To the extent the law allows, we are not liable for indirect or consequential losses such as lost profit, and our total liability for a project is limited to the fees you paid us for that project. Nothing here limits liability that cannot be limited by law, such as for fraud.'] },
      { h: 'Changes, law and contact', p: ['We may update these terms and will change the date below when we do. Your written scope states which law applies to your project. Questions about these terms: ' + E + '.'] },
    ],
  },

  cookies: {
    title: 'Cookie Policy and Browser Storage | eXPRTSOL',
    description: 'eXPRTSOL does not set advertising or analytics cookies on this website. What that means, what third-party links do, and what changes if we add analytics.',
    h1: 'Cookie policy',
    intro: 'Short version: this website does not use cookies to track you, and you will not see a cookie banner because there is nothing to consent to.',
    sections: [
      { h: 'What this site sets on your device', p: ['This website does not set advertising, analytics or tracking cookies, and it does not store identifiers in your browser’s local storage. The only things that work in your browser are the page itself, its stylesheet and script, and the fonts, all served from exprtsol.com.'] },
      { h: 'Fonts', p: ['The fonts on this site are hosted on our own server. Your browser does not contact Google or any other font service when you visit.'] },
      { h: 'Our hosting provider', p: ['Netlify hosts the site and keeps ordinary server logs, such as IP address and the pages requested, for security and reliability. That is not a cookie, and it is described in the privacy policy.'] },
      { h: 'When you leave for another service', p: ['Some links take you elsewhere: Calendly for booking a call, WhatsApp for messaging, and your own email app. Those services run on their own sites and can set their own cookies under their own policies. Nothing from them loads on our pages until you click.'] },
      { h: 'If this changes', p: ['If we add analytics or any tool that uses cookies, we will do three things first: update this page with the name of the tool, what it measures and how long its cookies last; update the privacy policy; and ask for your consent through a clear banner where the law requires it. Nothing optional will load before you say yes.'] },
      { h: 'Your browser controls', p: ['You can block or delete cookies in your browser settings at any time. Doing so does not affect this site, because it does not depend on them.'] },
      { h: 'Questions', p: ['Write to ' + E + '.'] },
    ],
  },
};

export const legalOrder = ['privacy', 'terms', 'cookies'];
export const legalHtml = (id, esc) => {
  const x = legal[id];
  const sec = x.sections.map((s) => `<section class="lg-s"><h2>${esc(s.h)}</h2>${(s.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}${s.ul ? `<ul>${s.ul.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${(s.p2 || []).map((t) => `<p>${esc(t)}</p>`).join('')}</section>`).join('');
  return `<article class="sec tone-b legal" aria-labelledby="lg-h"><div class="wrap lg-in"><header class="lg-head"><h1 class="h-lg" id="lg-h">${esc(x.h1)}</h1><p class="sec-sub">${esc(x.intro)}</p><p class="fine mono">Last updated ${updatedLabel}</p></header>${sec}<nav class="lg-more" aria-label="Other legal pages">${legalOrder.filter((k) => k !== id).map((k) => `<a class="btn btn-ghost" href="legal/${k}/">${esc(legal[k].h1)}</a>`).join('')}<a class="btn btn-ghost" href="#contact">Contact us</a></nav></div></article>`;
};
