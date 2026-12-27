export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  location: string;
  logo: 'payu';
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    org: 'PayU',
    role: 'Software Engineer',
    period: 'July 2025 – Present',
    location: 'Bengaluru',
    logo: 'payu',
    highlights: [
      'Lead ICICI engineering work in Wibmo ACS; mentor two junior engineers',
      'FlashPay, passkeys, RuPay, and bank-app approval design and integration',
      '95M+ ICICI migration; NetSafe modernization and 120M+ record migration',
      'Load testing, API automation, and production observability',
    ],
  },
  {
    org: 'PayU',
    role: 'Associate Software Engineer',
    period: 'July 2023 – July 2025',
    location: 'Bengaluru',
    logo: 'payu',
    highlights: [
      'Maximizer payment routing engine and admin services',
      'Audit pipeline for 500K+ daily events',
      'Issuer authentication API integrations',
      'Bulk card-operations automation',
    ],
  },
];

export const education = {
  org: 'Visvesvaraya National Institute of Technology (VNIT)',
  degree: 'B.Tech Civil Engineering',
  period: 'July 2019 – July 2023',
  location: 'Nagpur',
  logo: 'vnit' as const,
  highlights: ['Bachelor of Technology'],
};

export const awards = [
  {
    title: 'Extra Miles Award — HDFC NetSafe',
    description: 'Zero-downtime migration of 120M+ transaction records and platform modernization.',
    logo: 'payu' as const,
  },
  {
    title: 'Extra Miles Award — HDFC Kavach',
    description: 'Design and integration of in-app payment approvals on ACS.',
    logo: 'payu' as const,
  },
] as const;