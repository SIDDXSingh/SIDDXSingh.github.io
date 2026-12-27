export type SkillItem = {
  name: string;
  detail: string;
  logo?: string;
};

export const skillGroups = [
  {
    title: 'Payments & identity',
    items: [
      { name: 'EMV 3-D Secure', detail: 'Issuer challenge journeys and OTP fallback for card payments.', logo: 'emv' },
      { name: 'ACS', detail: 'Wibmo Access Control Server work for issuer authentication.', logo: 'wibmo' },
      { name: 'FlashPay MFA', detail: 'Biometric checkout with device binding on existing 3DS rails.', logo: 'payu' },
      { name: 'WebAuthn / FIDO2 / Passkeys', detail: 'Passkey registration and authentication for issuer challenges.', logo: 'webauthn' },
      { name: 'Out-of-band authentication', detail: 'Bank-app approval design and integration.', logo: 'oob' },
      { name: 'Payment routing', detail: 'Configurable provider selection, traffic split, and fallback.', logo: 'routing' },
      { name: 'Issuer integrations', detail: 'Axis, ICICI, and HDFC authentication and platform work.', logo: 'issuers' },
      { name: 'Reconciliation', detail: 'Migration checks and payment-record matching.', logo: 'reconciliation' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Java', detail: 'Primary language for ACS, routing, migrations, and utilities.', logo: 'java' },
      { name: 'Spring Boot', detail: 'Microservices, migration utilities, and ACS-facing APIs.', logo: 'spring' },
      { name: 'Hibernate', detail: 'ORM access for issuer and platform persistence.', logo: 'hibernate' },
      { name: 'Vert.x', detail: 'Async card-operations services with React admin flows.', logo: 'vertx' },
      { name: 'REST APIs', detail: 'Authentication, routing, and admin contracts with timeouts and fallback.', logo: 'rest' },
      { name: 'Microservices', detail: 'Extracted routing and admin services on Java 17.', logo: 'microservices' },
      { name: 'Concurrency', detail: 'Parallel processing for high-volume migration and platform work.', logo: 'concurrency' },
      { name: 'Platform modernization', detail: 'Legacy payment-platform upgrades and runtime updates.', logo: 'modernization' },
    ],
  },
  {
    title: 'Data & messaging',
    items: [
      { name: 'Apache Kafka', detail: 'Audit events, asynchronous updates, and recovery support.', logo: 'kafka' },
      { name: 'Redis', detail: 'Short-lived authentication state and session support.', logo: 'redis' },
      { name: 'MySQL', detail: 'Relational persistence for issuer and platform services.', logo: 'mysql' },
      { name: 'Oracle', detail: 'Additional issuer persistence alongside MySQL.', logo: 'oracle' },
      { name: 'MSSQL', detail: 'Microsoft SQL Server, used on the legacy platform before migration.', logo: 'sqlserver' },
      { name: 'PostgreSQL', detail: 'Relational store used across backend services.', logo: 'postgres' },
      { name: 'MongoDB', detail: 'Document store listed in the working stack.', logo: 'mongo' },
    ],
  },
  {
    title: 'Security concepts',
    items: [
      { name: 'Session security', detail: 'Authenticated sessions for payment SDK and API requests.', logo: 'session' },
      { name: 'Payload integrity', detail: 'Checks that authentication messages have not been altered.', logo: 'integrity' },
      { name: 'Encryption', detail: 'Protection of sensitive authentication payloads in transit.', logo: 'encryption' },
      { name: 'Key exchange', detail: 'Secure session setup between client and authentication services.', logo: 'keyexchange' },
      { name: 'Signature verification', detail: 'Signed approvals and WebAuthn assertion checks.', logo: 'signature' },
      { name: 'Device binding', detail: 'Binding a card journey to a verified customer device.', logo: 'devicebinding' },
    ],
  },
  {
    title: 'Quality & ops',
    items: [
      { name: 'API automation', detail: 'Automated API checks across ACS modules; 60%+ less testing effort.', logo: 'apiautomation' },
      { name: 'Grafana', detail: 'Payment and application dashboards with paging alerts.', logo: 'grafana' },
      { name: 'Kibana', detail: 'Log and merchant-metric views for operations.', logo: 'kibana' },
      { name: 'Docker', detail: 'Container packaging used in the delivery stack.', logo: 'docker' },
      { name: 'Kubernetes', detail: 'Orchestration exposure on cloud environments.', logo: 'kubernetes' },
      { name: 'Jenkins', detail: 'CI pipelines for backend services.', logo: 'jenkins' },
      { name: 'AWS', detail: 'Cloud infrastructure used for backend services.', logo: 'aws' },
      { name: 'Linux', detail: 'Day-to-day runtime and debugging environment.', logo: 'linux' },
      { name: 'CI/CD', detail: 'Build, test, and release support with production monitoring.', logo: 'cicd' },
    ],
  },
  {
    title: 'Also',
    items: [
      { name: 'SQL', detail: 'Querying, migration mapping, and routing-failure analysis.', logo: 'sql' },
      { name: 'C++', detail: 'Additional language used in earlier coursework and practice.', logo: 'cplusplus' },
      { name: 'Python', detail: 'ML notebooks, vision scripts, and experiment code.', logo: 'python' },
      { name: 'JavaScript', detail: 'Admin and UI work alongside backend services.', logo: 'javascript' },
      { name: 'React', detail: 'Admin interface for card-operations workflows.', logo: 'react' },
      { name: 'System design (HLD/LLD)', detail: 'Architecture-reviewed designs for issuer authentication features.', logo: 'systemdesign' },
      { name: 'PyTorch', detail: 'Autoencoders, GANs, YOLO, and U-Net experiments.', logo: 'pytorch' },
      { name: 'OpenCV', detail: 'Sign-language detection, tracking, and classical vision.', logo: 'opencv' },
    ],
  },
] as const;

export const skillMarquee = skillGroups.flatMap((group) => group.items);