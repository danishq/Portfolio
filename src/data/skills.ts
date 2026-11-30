import type { SkillCategory } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      'React.js',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'DOM Manipulation',
      'Tailwind CSS',
      'Internationalization (i18n)',
      'Service Workers',
      'Web Push API',
    ],
    featuredSkills: ['DOM Manipulation', 'React.js'],
  },
  {
    id: 'integrations',
    title: 'Integrations',
    skills: [
      'Adobe Target',
      'Mailgun',
      'Razorpay',
      'WordPress',
      'WooCommerce',
    ],
    featuredSkills: ['Adobe Target'],
  },
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      'Java',
      'JavaScript',
      'TypeScript',
      'Python',
      'PHP',
      'Bash',
    ],
    featuredSkills: ['JavaScript', 'Java'],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      'Spring Boot',
      'Spring Security',
      'REST APIs',
      'JWT Authentication',
      'Webhooks',
      'Change Data Capture (CDC)',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Search',
    skills: [
      'MongoDB',
      'PostgreSQL',
      'Elasticsearch',
      'Kibana',
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Tools',
    skills: [
      'Docker',
      'Linux',
      'Oracle Cloud',
      'Git',
      'Cron Jobs',
      'Graphify',
      'Model Context Protocol (MCP)',
    ],
  },
];
