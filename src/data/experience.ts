// Work history, newest first. Keep it the same as your resume and LinkedIn.
export interface Experience {
  role: string;
  org: string;
  type: string;
  period: string;
  location?: string;
  current?: boolean;
  summary: string;
}

export const experience: Experience[] = [
  {
    role: 'Software Developer Trainee',
    org: 'Oraqosoft IT Solutions',
    type: 'Trainee',
    period: 'Jul 2026 – Present',
    location: 'Noida',
    current: true,
    summary:
      'Full-stack features for a production multi-tenant WhatsApp Business SaaS on Angular 17, Node.js/Express and MySQL: Meta Embedded Signup and Marketing API integrations, an LLM-powered resume-tailoring API, and password security across the stack. Caught a cross-tenant data-isolation bug in code review before it was adopted.',
  },
  {
    role: 'Backend Development Intern',
    org: 'CodSoft',
    type: 'Internship',
    period: 'Jul 2025 – Sep 2025',
    location: 'Remote',
    summary:
      'Built the backend of an interview-scheduling platform in Java and Spring Boot: REST APIs for interview slots, candidates and feedback, Hibernate/JPA on MySQL, and Spring Security with JWT and role-based access.',
  },
];
