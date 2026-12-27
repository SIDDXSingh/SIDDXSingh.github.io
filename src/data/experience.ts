export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    org: 'PayU',
    role: 'Software Engineer',
    period: 'July 2025 – Present',
    location: 'Bengaluru',
    highlights: [
      'Lead ICICI engineering pod in Wibmo ACS; mentor two junior engineers',
      'FlashPay, WebAuthn passkeys, RuPay, HDFC Kavach, ICICI iMobile design and integration',
      '95M+ ICICI migration utility; NetSafe modernization and 120M+ record migration',
      'Load testing, Karate automation, Grafana/Kibana observability',
    ],
  },
  {
    org: 'PayU',
    role: 'Associate Software Engineer',
    period: 'July 2023 – July 2025',
    location: 'Bengaluru',
    highlights: [
      'Maximizer payment routing engine and admin microservices',
      'Kafka audit pipeline (500K+ daily events)',
      '20+ ACS external API integrations',
      'Bulk card operations automation with Vert.x and React',
    ],
  },
  {
    org: 'Visvesvaraya National Institute of Technology (VNIT)',
    role: 'B.Tech Civil Engineering',
    period: 'July 2019 – July 2023',
    location: 'Nagpur',
    highlights: ['Bachelor of Technology'],
  },
];

export const awards = [
  {
    title: 'Extra Miles Award — HDFC NetSafe',
    description: 'Zero-downtime migration of 120M+ transaction records and platform modernization.',
  },
  {
    title: 'Extra Miles Award — HDFC Kavach',
    description: 'Design and integration of in-app payment approvals on ACS.',
  },
] as const;