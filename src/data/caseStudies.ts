export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  era: string;
  stack: string[];
  context: string[];
  contribution: string[];
  architecture?: { left: string; right: string };
  flow?: string[];
  outcomes: string[];
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'flashpay',
    title: 'FlashPay biometric checkout',
    tagline: 'Fingerprint and Face ID instead of SMS OTP on 3-D Secure',
    era: 'Software Engineer · PayU / Wibmo',
    stack: ['Java', 'Spring Boot', 'Redis', 'Oracle', 'MySQL', '3DS', 'Tridentity'],
    context: [
      'FlashPay lets cardholders approve payments with fingerprint or Face ID inside a merchant app, with OTP fallback and device binding on existing 3DS rails.',
      'Live for participating issuers including Axis and ICICI; Axis cardholders on Flipkart use biometric authentication announced with PayU and Wibmo in 2026.',
    ],
    architecture: {
      left: 'Tridentity: device and SIM binding, registration, approval verification, signed results',
      right: 'ACS: issuer eligibility, EMV 3DS challenge, OTP fallback, registration state, network reporting',
    },
    contribution: [
      'Designed and built core FlashPay authentication on Tridentity',
      'Integrated the engine into the existing ACS challenge for Axis and ICICI',
      'Registration, SIM binding, transaction approve/decline, signature verification, callbacks, and Redis-backed live state',
      'Extended ICICI card registration lookups and persistence to Oracle alongside MySQL',
      'Coordinated PayU Payments, Wibmo, Tridentity, SDK, and bank teams',
    ],
    flow: [
      'Customer starts card payment',
      'ACS checks issuer, card, and registration eligibility',
      'First-time users complete OTP and consent while device and SIM are bound',
      'Returning users approve in the app',
      'Backend verifies encrypted session, payload integrity, device association, live transaction state, and approval signature',
      'ACS completes 3DS; OTP remains fallback on timeout, mismatch, or failure',
    ],
    outcomes: [
      'Biometric authentication on production issuer rails without rebuilding ACS',
      'Device and SIM binding with signed approvals',
      'Cross-database issuer support for ICICI',
    ],
  },
  {
    slug: 'passkeys',
    title: 'In-house WebAuthn passkeys',
    tagline: 'Phishing-resistant OTP alternative on ACS',
    era: 'Software Engineer · Wibmo ACS',
    stack: ['WebAuthn', 'FIDO2', 'Java', 'Spring Boot', 'Redis', 'Yubico WebAuthn'],
    context: [
      'Passwordless authentication using public-key credentials: the device holds the private key; the server stores the public key and verifies signed challenges.',
      'Biometric or PIN unlock stays on the device. Backend never receives biometric templates.',
    ],
    contribution: [
      'Built passkey registration and authentication APIs',
      'Redis-backed challenges, retry limits, and failed-attempt tracking',
      'Browser fingerprint to identify card–browser credentials',
      'Integrated into ACS challenge orchestration with OTP fallback',
      'Reused the same service for RuPay with network-specific result mapping on ACS',
    ],
    outcomes: [
      'Shared credential service for in-house and RuPay paths',
      'OTP fallback on verification failure or unsupported browsers',
    ],
    note:
      'Mastercard and Visa passkey flows in ACS are separate integration paths. Those are architecture exposure in the broader ecosystem, distinct from the in-house and RuPay implementation above.',
  },
  {
    slug: 'imobile',
    title: 'ICICI iMobile in-app approval',
    tagline: 'OTP alternative through the banking app',
    era: 'Software Engineer · Design & integration',
    stack: ['ACS', 'Redis', 'Oracle', 'Out-of-band auth', 'HLD / LLD'],
    context: [
      'Eligible card payments can offer SMS OTP or approval in ICICI iMobile.',
      'Current design and integration initiative. Phase 1 focuses on browser and URL-redirection flows.',
    ],
    contribution: [
      'Independently authored HLD and LLD, reviewed by architects',
      'Led API contracts, eligibility, push, callback, retry, fallback, and reporting discussions',
      'Designed Redis correlation so a late iMobile callback cannot override completed OTP fallback',
    ],
    flow: [
      'Customer chooses iMobile on an eligible payment',
      'ACS sends correlated push through bank middleware',
      'Customer approves in iMobile; bank callback sets the result',
      'Browser polls status; ACS completes 3DS',
      'Push failure, timeout, or resend exhaustion falls back to OTP',
    ],
    outcomes: ['Additive authentication choice on the existing ACS challenge framework'],
  },
  {
    slug: 'hdfc-kavach',
    title: 'HDFC Kavach push authentication',
    tagline: 'Check, tap, approve in the HDFC app',
    era: 'Software Engineer · PayU',
    stack: ['ACS', 'Kafka', 'Java', 'Spring Boot', 'HLD / LLD'],
    context: [
      'HDFC Kavach replaces SMS OTP friction with in-app approval for eligible NetBanking and payment journeys.',
    ],
    contribution: [
      'Authored HLD and LLD; presented architecture review',
      'Server-side challenge orchestration, callbacks, and OTP fallback',
      'Kafka batching and retries for consent updates off the synchronous payment path',
    ],
    outcomes: ['Extra Miles Award for HDFC Kavach integration', 'More reliable consent processing via event-driven pipeline'],
  },
  {
    slug: 'hdfc-netsafe',
    title: 'HDFC NetSafe modernization',
    tagline: 'Virtual card platform scale-up and zero-downtime migration',
    era: 'Software Engineer · Led 2 engineers',
    stack: ['Java 11', 'JBoss 8', 'SQL Server', 'MySQL', 'CDC'],
    context: [
      'NetSafe issues virtual card numbers so the real card is not exposed on merchant sites.',
      'Legacy JDK 8 / JBoss 7 stack needed modernization and a cross-database migration at very large scale.',
    ],
    contribution: [
      'Led two engineers through JDK 8→11 and JBoss 7→8 upgrade',
      'Application-wide performance work: 40–50 to 400+ TPS, peak latency down 25–35%',
      'Java utility for 120M+ records SQL Server → MySQL',
      'SQL Server triggers captured live changes during bulk copy; reconciled before cutover',
    ],
    flow: [
      'Bulk migration of historical data',
      'Trigger-based capture of live production changes',
      'Sync incremental changes to MySQL',
      'Reconcile and cut over without service downtime',
    ],
    outcomes: ['Extra Miles Award for zero-downtime migration', '8–10× throughput improvement on the platform'],
  },
  {
    slug: 'maximizer',
    title: 'Maximizer payment routing',
    tagline: 'Configurable PSP selection for higher success rates',
    era: 'Associate Software Engineer · PayU',
    stack: ['Java 17', 'Spring Boot', 'Kafka', 'Vert.x', 'React'],
    context: [
      'PayU Maximizer routes transactions across payment providers using business rules: amount, traffic split, priority, and fallback.',
    ],
    contribution: [
      'Configuration-driven routing engine; ~20% higher success on high-value payments',
      'Extracted routing into Java 17 microservices with admin self-service',
      'Kafka audit pipeline at 500K+ daily events; SQL analysis for provider failures',
      '20+ ACS external APIs with timeouts and fallback',
      'Vert.x and React bulk card blocking; ~80% less manual operations effort',
    ],
    outcomes: ['15+ engineering hours saved per week on routing changes', 'Event-driven audit visibility'],
  },
  {
    slug: 'reliability',
    title: 'Production reliability & scale',
    tagline: 'Migrations, recovery, automation, and observability',
    era: 'Software Engineer · Wibmo ACS',
    stack: ['Kafka', 'Karate', 'Grafana', 'Kibana', 'Java'],
    context: [
      'Ownership beyond feature delivery: ICICI pod leadership, festive-sale capacity, incident response, and platform hygiene.',
    ],
    contribution: [
      'Lead ICICI pod; mentor two junior engineers; HLD/LLD and code review',
      '95M+ ICICI records migrated with partitioned thread-pool processing and reconciliation',
      'Direct participation in ACS load testing: ~150 to ~1,000 TPS in tests (team result)',
      'Kafka-based recovery utility for 1M+ payment authentication records after a production data defect',
      'Karate API automation across ACS modules; 60%+ reduction in testing effort',
      '15+ Grafana and Kibana dashboards with Teams and on-call paging alerts',
    ],
    outcomes: [
      'Tested throughput headroom before major e-commerce sale events',
      'Faster regression validation and stronger production visibility',
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}