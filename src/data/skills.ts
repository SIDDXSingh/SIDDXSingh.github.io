export const skillGroups = [
  {
    title: 'Payments & identity',
    items: [
      'EMV 3-D Secure',
      'ACS',
      'FlashPay MFA',
      'WebAuthn / FIDO2 / Passkeys',
      'Out-of-band authentication',
      'Payment routing',
      'Issuer integrations',
      'Reconciliation',
    ],
  },
  {
    title: 'Backend',
    items: [
      'Java',
      'Spring Boot',
      'Hibernate',
      'Vert.x',
      'REST APIs',
      'Microservices',
      'Concurrency',
      'J2EE / JBoss',
    ],
  },
  {
    title: 'Data & messaging',
    items: ['Apache Kafka', 'Redis', 'MySQL', 'Oracle', 'SQL Server', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Security concepts',
    items: [
      'JWT sessions',
      'HMAC integrity',
      'AES-GCM',
      'ECDH / HKDF',
      'Signature verification',
      'Device binding',
    ],
  },
  {
    title: 'Quality & ops',
    items: [
      'Karate',
      'Grafana',
      'Kibana',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'AWS (EC2, S3, EKS, ElastiCache)',
      'Linux',
      'CI/CD',
    ],
  },
  {
    title: 'Also',
    items: ['SQL', 'C++', 'Python', 'JavaScript', 'React', 'System design (HLD/LLD)'],
  },
] as const;