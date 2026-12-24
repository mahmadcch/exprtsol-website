// Case studies. Every statement here comes from the project summaries already published on the site (src/data.mjs `projects`).
// Metrics are as reported by the team or client. Nothing is invented: where a field is unknown it is left empty and the page leaves that block out.
// To publish a draft entry: fill in `line`, `problem`, `solution` (and `results` / `tech` if known) and remove `draft: true`.
// relatedService is an id from D.services, relatedProduct a slug from products.mjs (or null).
export const caseStudies = [
  { id: 'mdvoice', name: 'MDVoice', tag: 'Healthcare', line: 'Voice-to-SOAP notes for Canadian clinicians.',
    problem: 'Writing up each visit as a SOAP note takes clinician time.',
    solution: 'MDVoice turns a clinician\u2019s spoken notes into SOAP-format notes. Data handling is aligned with HIPAA.',
    results: ['Documentation time down by up to 70%', 'Transcription accuracy up about 30%'], tech: [],
    relatedService: 'custom-ai-integrations', relatedProduct: 'ai-document-processing' },
  { id: 'careerify', name: 'Careerify', tag: 'Hiring', line: 'A reverse-recruiter platform.',
    problem: 'The goal was a working first version of a reverse-recruiter platform.',
    solution: 'eXPRTSOL built the MVP of the platform.',
    results: ['MVP in 3 weeks'], tech: [],
    relatedService: 'saas-mvp', relatedProduct: null },
  { id: 'remotoco', name: 'Remotoco', tag: 'Hiring', line: 'A European job platform.',
    problem: 'A job platform depends on how well it matches people to roles and how quickly hiring completes.',
    solution: 'eXPRTSOL worked on Remotoco, a European job platform, with GDPR-conscious data handling.',
    results: ['5,000+ users', 'Matching quality up about 30%', 'Time to hire down about 20%'], tech: [],
    relatedService: 'web-applications', relatedProduct: null },
  { id: 'mapvue', name: 'MapVue', tag: 'Project', line: '',
    problem: '', solution: '', results: [], tech: [],
    relatedService: 'web-applications', relatedProduct: null, draft: true },
  { id: 'gluon', name: 'Gluon', tag: 'Marketing automation', line: 'An AI email assistant linked to HubSpot.',
    problem: 'Marketing teams need help drafting email while keeping control of what goes out.',
    solution: 'Gluon is an AI email assistant linked to HubSpot. Marketers can edit all of its outputs.',
    results: ['Live with real users'], tech: ['HubSpot'],
    relatedService: 'business-process-automation', relatedProduct: 'ai-workflow-automation' },
  { id: 'islam-and-ai', name: 'Islam and AI', tag: 'Knowledge', line: 'A source-grounded chatbot over 10,000+ documents.',
    problem: 'Answers had to come from a large body of source documents, not from guesses.',
    solution: 'A chatbot grounded in the source documents, built over 10,000+ of them.',
    results: ['95%+ answer accuracy, as reported', 'About 500 daily users'], tech: [],
    relatedService: 'knowledge-rag', relatedProduct: 'ai-customer-support' },
  { id: 'safetaper', name: 'SafeTaper', tag: 'Care and support', line: 'Ongoing technical care for a physician-supervised programme website.',
    problem: 'A physician-supervised programme needs its website kept working and up to date.',
    solution: 'eXPRTSOL provides ongoing technical care for the programme\u2019s website.',
    results: [], tech: [],
    relatedService: 'web-applications', relatedProduct: null },
];
export const csPublished = caseStudies.filter((c) => !c.draft);
export const csById = Object.fromEntries(caseStudies.map((c) => [c.id, c]));
export const csByName = Object.fromEntries(csPublished.map((c) => [c.name, c]));
