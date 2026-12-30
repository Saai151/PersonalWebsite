export interface Stop {
  company: string;
  role: string;
  period: string;
  place?: string;
  summary: string;
  details?: string[];
  href?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies?: string[];
  links?: { label: string; href: string }[];
}

export interface Post {
  id: string;
  date: string;
  text: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export const LINKS = {
  x: 'https://x.com/SaaiArora',
  linkedin: 'https://www.linkedin.com/in/saai-arora-2a94921b9',
  github: 'https://github.com/Saai151',
  replicas: 'https://replicas.dev',
};

/** From Saai's Replicas Wrapped card, posted Dec 29, 2026. */
export const YEAR = {
  year: 2026,
  pullRequestsMerged: 2221,
  workspaces: 5412,
  agentsAtOnce: 61,
};

export const stops: Stop[] = [
  {
    company: 'Replicas',
    role: 'Co-founder and CTO',
    period: 'May 2026 to now',
    place: 'San Francisco',
    summary: 'Run any coding agent in the cloud. Y Combinator, Spring 2026.',
    href: LINKS.replicas,
  },
  {
    company: 'General Context Labs',
    role: 'Founding engineer',
    period: 'Dec 2025 to May 2026',
    place: 'New York',
    summary: 'Hire number one.',
  },
  {
    company: 'Shopify',
    role: 'Software engineer intern',
    period: 'Sep to Dec 2025',
    summary: 'Checkout, the part that handles 500M+ transactions.',
    details: [
      'Cut validation errors by 55% and latency by 20% by unifying React hooks and simplifying the GraphQL logic.',
      'Prevented 90+ flaky end-to-end tests with a Ruby Kafka writer wrapper that kept Monorail events out of test runs.',
    ],
  },
  {
    company: 'IBM',
    role: 'Software engineer intern',
    period: 'Jan to Aug 2025',
    place: 'Markham, Ontario',
    summary: 'IBM Bob, z/OS debugging and a lot of Java.',
    details: [
      'Built a Python FastMCP server behind an AI debugging assistant for z/OS, cutting troubleshooting time by 30%.',
      'Built REST endpoints in Java for IMS debugger configuration, for a z/OS client worth $1M+ a year.',
      'Fixed 50+ security vulnerabilities in a C/C++ codebase and put OWASP ZAP scans into the Jenkins pipeline.',
      'Contributed to Kubernetes through IBM’s open source program.',
    ],
  },
  {
    company: 'Squeak',
    role: 'Technical founder',
    period: 'From Nov 2024, 7 months',
    summary: 'A language learning app that wrote you stories. 700+ users, and it made money.',
    details: [
      'Built the whole stack: React, Go, Supabase and PostgreSQL.',
      'Generated stories on AWS Lambda and SQS, managed with Terraform.',
      'Added a retrieval pipeline with Tavily and GCP Translation for multilingual stories.',
    ],
  },
  {
    company: 'Autotrader',
    role: 'Software developer intern',
    period: 'From Jan 2024, 5 months',
    summary: 'Pricing analytics for 1,500+ dealerships.',
    details: [
      'Built the regression model behind the analytics with scikit-learn.',
      'Improved data accuracy by 85% and automated the pipeline, saving 200+ hours a year.',
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'Replicas on your phone',
    description:
      'Start agents, steer them mid-run and merge pull requests from iPhone, iPad or Android. One of my agents keeps it level with the web app every time we ship.',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/replicas/id6795788812' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.tryreplicas.mobile',
      },
    ],
  },
  {
    name: 'Home GPU, cloud agent',
    description:
      'gpt-oss:20b running on the RTX card at home, answering a coding agent that lives in a cloud VM. I asked Replicas to set it up and it took about 20 minutes.',
    technologies: ['Ollama', 'Tailscale', 'Pi'],
    links: [{ label: 'The post', href: 'https://x.com/SaaiArora/status/2135216055060467854' }],
  },
  {
    name: 'Squeak',
    description: 'Learn a language from stories written for you. 700+ users.',
    technologies: ['React', 'Go', 'Supabase', 'AWS'],
  },
  {
    name: 'Caitlyn',
    description: 'A ray tracer. Moving the work to the GPU made renders 53% faster.',
    technologies: ['C++', 'CUDA', 'Embree', 'Docker'],
  },
  {
    name: 'PickUp',
    description: 'A full-stack web app with Google sign-in, deployed on AWS.',
    technologies: ['React', 'Express', 'Docker', 'AWS'],
  },
];

/** Quoted word for word from x.com/SaaiArora. */
export const posts: Post[] = [
  {
    id: '2116708601712804084',
    date: 'Nov 1',
    text: 'decided to hand write a PR with no AI',
    image: {
      src: '/images/2026/greptile.png',
      alt: 'Greptile code review score: 0 out of 5',
      width: 328,
      height: 84,
    },
  },
  {
    id: '2112349766323695933',
    date: 'Oct 20',
    text: 'Perfect spot to spawn some cloud agents',
    image: {
      src: '/images/2026/arena.jpg',
      alt: 'Chase Center lit violet during a basketball game, from the stands',
      width: 900,
      height: 1200,
    },
  },
  {
    id: '2125389317623455898',
    date: 'Nov 25',
    text: 'CTO = Chief Twitter Officer',
  },
  {
    id: '2119956369482952949',
    date: 'Nov 10',
    text: 'Perfect spot to spawn some cloud agents',
    image: {
      src: '/images/2026/lake.jpg',
      alt: 'A sunny deck over a lake with hills behind it',
      width: 900,
      height: 1200,
    },
  },
  {
    id: '2130147160499105905',
    date: 'Dec 8',
    text: 'scottie barnes MVP',
  },
  {
    id: '2132200018022990226',
    date: 'Dec 13',
    text: 'Iykyk',
    image: {
      src: '/images/2026/train.jpg',
      alt: 'A laptop running Replicas on a train seat in amber light',
      width: 900,
      height: 1200,
    },
  },
  {
    id: '2116066320043446499',
    date: 'Oct 30',
    text: 'the worst part about living in sf is that i can’t wear my timbs anymore',
  },
];
