// Site-wide settings: who you are, how to reach you, and the kind of role you're looking for.

interface SiteConfig {
  name: string;
  firstName: string;
  role: string;
  tagline: string;
  location: string;
  timezone: string;
  email: string;
  socials: { linkedin: string; github: string };
  /** Resume PDF. After adding public/resume.pdf, change this to '/resume.pdf'. */
  resumeUrl: string;
  /** Contact form delivery via web3forms.com. The access key is public by design. Empty = email links instead of the form. */
  web3forms: { accessKey: string; hcaptcha: boolean };
  /** Optional, cookie-free analytics. */
  analytics: { provider: null | 'goatcounter' | 'cloudflare'; id: string };
  /** googleVerification: the code from Google Search Console's "HTML tag" method (only the content="..." part). */
  seo: { title: string; description: string; ogImage: string; googleVerification: string };
  /** Words between *asterisks* get the yellow highlighter. */
  hero: { headline: string; note: string; intro: string };
  bio: string[];
  resumeSummary: string;
  /** The role you're looking for. Shown on the home, contact and thanks pages. Set `open: false` to hide the note. */
  jobSearch: { open: boolean; label: string; detail: string; responseTime: string };
}

export const site: SiteConfig = {
  name: 'Bhaumik Singh Chauhan',
  firstName: 'Bhaumik',
  role: 'Software Developer',
  tagline: 'Full-stack software developer · Java · Spring Boot · Node.js · Angular',
  location: 'Noida, India',
  timezone: 'IST (UTC+5:30)',
  email: 'bhaumiksingh10@gmail.com',
  socials: {
    // Same URL as the resume, emails and GitHub profile.
    linkedin: 'https://www.linkedin.com/in/bhaumiksingh10/',
    github: 'https://github.com/Bhaumiksingh10',
  },
  // Software Engineer resume on Google Drive. To replace the PDF but keep this link: Drive → Manage versions → Upload new version.
  resumeUrl: 'https://drive.google.com/file/d/1IQKflKgdn5erZCAq0DsnS9YmfvVrdSlE/view?usp=sharing',
  web3forms: { accessKey: 'd9434f5f-5f7e-42b2-b37d-cadc7193e5c1', hcaptcha: false },
  analytics: { provider: null, id: '' },
  seo: {
    title: 'Bhaumik Singh Chauhan — Software Developer (Java, Spring Boot, Node.js, Angular)',
    description:
      'Bhaumik Singh Chauhan is a full-stack software developer in Noida, India. He ships features to a production SaaS with Angular, Node.js and MySQL at Oraqosoft, and builds backends in Java and Spring Boot.',
    ogImage: '/og/default.png',
    googleVerification: '',
  },
  hero: {
    headline: 'I build and ship *full-stack* software.',
    note: 'frontend, backend, APIs, LLMs: whatever the job needs',
    intro:
      "I'm Bhaumik, a full-stack developer at Oraqosoft in Noida. I ship features to a production multi-tenant WhatsApp Business SaaS built on Angular 17, Node.js/Express and MySQL, and I build backends in Java and Spring Boot. I'm looking for my next full-time Software Developer role.",
  },
  bio: [
    "At Oraqosoft I work across the whole stack of a multi-tenant WhatsApp Business SaaS: Angular 17 screens, Node.js/Express APIs and MySQL. I've integrated Meta's Embedded Signup and Marketing APIs, built an LLM-powered resume-tailoring API, and caught a cross-tenant data bug in code review before it was adopted.",
    'Before that I built backends in Java and Spring Boot: an interview-scheduling platform during my CodSoft internship, a finance dashboard API with JWT and role-based access, and IntelliLib, whose recommendation research won Best Paper at the International Symposium on AI Frontiers 2.0.',
    "Working in two stacks has taught me that the fundamentals carry over: clear API contracts, a schema that fits the data, and security checked at every layer. I'm happy to work in whatever stack your team uses.",
  ],
  resumeSummary:
    'Full-stack software developer shipping features to a production multi-tenant WhatsApp Business SaaS on Angular 17, Node.js/Express and MySQL, with Java and Spring Boot backends behind me. B.Tech CSE 2026 (CGPA 8.3) and Best Paper at AI Frontiers 2.0. Open to full-time Software Developer roles.',
  jobSearch: {
    open: true,
    label: 'Open to Software Developer roles',
    detail: 'Full-time · on-site, hybrid or remote',
    responseTime: 'within 24 hours',
  },
};
