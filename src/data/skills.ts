import type { IconName } from '../lib/icons';

export interface SkillGroup {
  title: string;
  icon: IconName;
  items: string[];
}

// Only list what you've used in real work or projects: interviewers ask about every item.
export const skills: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['Java', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    title: 'Backend',
    icon: 'server',
    items: ['Spring Boot', 'Spring Security', 'Hibernate / JPA', 'Node.js / Express', 'REST APIs', 'JWT'],
  },
  { title: 'Frontend', icon: 'layers', items: ['Angular 17', 'React', 'Astro', 'Tailwind CSS', 'HTML / CSS'] },
  {
    title: 'Data, AI & tools',
    icon: 'database',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'LLM APIs (OpenRouter)', 'Meta & WhatsApp APIs', 'Git & GitHub', 'Postman'],
  },
];
