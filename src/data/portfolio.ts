export interface Stop {
  /** Shown once per run of equal values. */
  year: string;
  company: string;
  href?: string;
  role: string;
  place?: string;
  summary?: string;
}

export interface Project {
  name: string;
  href?: string;
  description: string;
}

export const LINKS = {
  x: 'https://x.com/SaaiArora',
  linkedin: 'https://www.linkedin.com/in/saai-arora-2a94921b9',
  github: 'https://github.com/Saai151',
  replicas: 'https://replicas.dev',
};

/** Newest first. */
export const journey: Stop[] = [
  {
    year: '2026',
    company: 'Replicas',
    href: LINKS.replicas,
    role: 'Co-founder and CTO',
    place: 'San Francisco',
    summary: 'Went through Y Combinator in the spring, then raised a $4M seed.',
  },
  {
    year: '2025',
    company: 'General Context Labs',
    role: 'Founding engineer',
    place: 'New York',
    summary: 'Their first hire.',
  },
  {
    year: '2025',
    company: 'Shopify',
    role: 'Software engineer intern',
    summary: 'On the checkout team, where I cut validation errors by 55%. Met Tobi.',
  },
  {
    year: '2025',
    company: 'IBM',
    role: 'Software engineer intern',
    place: 'Markham',
    summary: 'Worked on IBM Bob and an AI debugging assistant for mainframes.',
  },
  {
    year: '2024',
    company: 'Squeak',
    role: 'Founder',
    summary: 'A language learning app that wrote you stories. It reached 700 users.',
  },
  {
    year: '2024',
    company: 'Autotrader',
    role: 'Software developer intern',
    summary: 'Built analytics used by 1,500 dealerships.',
  },
  {
    year: 'School',
    company: 'University of Waterloo',
    role: 'Computer science',
  },
];

export const projects: Project[] = [
  {
    name: 'Devillion',
    href: 'https://devillion.replicas.dev',
    description: 'A daily game for devs. The rarer your answer, the higher your rocket flies.',
  },
  {
    name: 'Replicas for iOS and Android',
    href: 'https://replicas.dev/mobile',
    description: 'Start agents and merge their pull requests from your phone.',
  },
  {
    name: 'Home GPU, cloud agent',
    href: 'https://x.com/SaaiArora/status/2135216055060467854',
    description: 'A coding agent in the cloud, thinking on the graphics card in my PC.',
  },
  {
    name: 'Caitlyn',
    description: 'A ray tracer in C++ and CUDA.',
  },
  {
    name: 'PickUp',
    description: 'A full-stack web app in React and Express.',
  },
];
