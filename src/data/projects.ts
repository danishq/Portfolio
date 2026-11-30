import type { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'adflipr-woocommerce',
    title: 'AdFlipr for WooCommerce',
    subtitle: 'WordPress & WooCommerce Integration Plugin',
    description:
      'Developed a WooCommerce integration plugin connecting online stores with the AdFlipr SaaS platform for product, order, checkout, revenue, and abandoned-cart event synchronization.',
    technologies: ['PHP', 'WordPress', 'WooCommerce', 'REST APIs'],
    contributions: [
      'Implemented WordPress REST API endpoints for store integration and event synchronization.',
      'Developed webhook processing and secure authentication for merchant store connections.',
      'Implemented event handling for product, order, checkout, revenue, and abandoned-cart marketing automation workflows.',
      'Published the source code under the GPL license for open-source distribution through the WordPress plugin ecosystem.',
    ],
    githubUrl: 'https://github.com/devadflipr/adflipr',
    engineeringDecisions: {
      approach:
        'Built on standard WordPress plugin architecture and WooCommerce action hooks to capture product, checkout, order, revenue, and abandoned-cart events in real time.',
      tradeOffs:
        'Dispatched authenticated webhook payloads directly to AdFlipr REST endpoints instead of queuing intermediate tables in store databases, minimizing overhead on storefront checkout performance.',
    },
    featured: true,
  },
  {
    id: 'codebase-intelligence',
    title: 'AI-Assisted Codebase Intelligence',
    subtitle: 'Knowledge Graph Integration via Model Context Protocol (MCP)',
    description:
      'Integrated Graphify across four repositories (React, Spring Boot, WordPress, and Shopify), generating individual and unified codebase knowledge graphs.',
    technologies: ['Graphify', 'Python', 'Antigravity', 'MCP'],
    contributions: [
      'Mapped relationships between files, functions, imports, and dependencies across four codebases.',
      'Enabled cross-repository code navigation across React, Spring Boot, WordPress, and Shopify services.',
      'Analyzed end-to-end execution flows across frontend, backend, and e-commerce integration layers.',
      'Configured Graphify MCP integration with Antigravity, enabling AI coding agents to access repository knowledge graphs and retrieve codebase context for intelligent code exploration and dependency analysis.',
    ],
    engineeringDecisions: {
      approach:
        'Used Graphify to map files, functions, imports, and cross-file dependencies into individual and unified knowledge graphs across all four repositories.',
      tradeOffs:
        'Exposing the graph via an MCP server lets coding agents query scoped graph neighborhoods for dependency analysis rather than loading full repository file trees into prompt context.',
    },
    featured: true,
  },
];
