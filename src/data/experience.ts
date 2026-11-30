import type { ExperienceItem } from '../types';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adflipr',
    company: 'AdFlipr',
    role: 'Full Stack Developer',
    period: 'August 2025 – Present',
    isCurrent: true,
    summary:
      'Developing Java 21 and Spring Boot production services alongside React/TypeScript builders, Web Push flows, and WooCommerce integrations.',
    contributions: [
      'Developed production backend services using Java 21 and Spring Boot, building REST APIs, business workflows, JWT authentication, and third-party integrations with Mailgun and Razorpay.',
      'Designed and optimized MongoDB and Elasticsearch queries, including complex filtering and aggregations, and worked with CDC pipelines for data synchronization and analytics workflows.',
      'Built and enhanced frontend applications using React and TypeScript, developing email and popup builders with HTML/CSS serialization, responsive rendering, preview, and export functionality.',
      'Implemented a browser-based Web Push Notification system using JavaScript Service Workers, Push API, and VAPID, integrating frontend subscription flows with Spring Boot backend services.',
      'Developed a WordPress/WooCommerce integration plugin with REST APIs, webhook processing, authentication, and event tracking for products, orders, checkout, and abandoned-cart workflows.',
      'Automated operational workflows using Bash, Python, and cron jobs; configured Docker-based MongoDB and Elasticsearch environments and provisioned Oracle Cloud Linux VMs.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'React',
      'TypeScript',
      'MongoDB',
      'Elasticsearch',
      'CDC Pipelines',
      'Service Workers',
      'Web Push API',
      'WooCommerce',
      'Docker',
      'Oracle Cloud',
    ],
    link: ['https://linkedin.com/company/adflipr'],
  },
  {
    id: 'mangrove-life',
    company: 'The Mangrove Life',
    role: 'Frontend Developer / Adobe Target',
    period: 'March 2023 – July 2025',
    isCurrent: false,
    summary:
      'Developed and maintained the e-commerce storefront in React.js while implementing Adobe Target personalization and experimentation.',
    contributions: [
      "Developed and maintained the company's e-commerce website using React.js, JavaScript, HTML, and CSS, building responsive interfaces and reusable frontend components.",
      'Integrated Adobe Target to implement website personalization and experimentation, enabling targeted content experiences and optimization of user interactions.',
      'Implemented frontend changes and personalized experiences using JavaScript, DOM manipulation, HTML, and CSS, working with page elements, dynamic content, and client-side behavior.',
      'Integrated REST APIs and implemented application state management using Redux, ensuring dynamic data rendering and consistent user experiences across the website.',
      'Developed responsive layouts using Tailwind CSS and optimized frontend components for cross-device compatibility and maintainability.',
    ],
    technologies: [
      'Adobe Target',
      'React.js',
      'JavaScript',
      'DOM Manipulation',
      'Redux',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'REST APIs',
    ],
    link: ['https://themangrove.in'],
  },
];
