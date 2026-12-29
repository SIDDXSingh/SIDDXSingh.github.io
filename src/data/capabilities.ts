export const capabilities = [
  {
    stages: [
      { label: 'Configure', detail: 'Business rules determine how a request should be routed.' },
      { label: 'Route', detail: 'Backend services apply those rules to select a provider.' },
      { label: 'Audit', detail: 'Asynchronous events make routing decisions available for analysis.' },
    ],
    id: 'services', label: 'Services', title: 'Services that work together.',
    description: 'Configurable backend services and asynchronous workflows, from routing decisions to audit events.',
    evidence: 'Java · Spring Boot · Kafka', href: '/work/maximizer', link: 'Explore Maximizer',
  },
  {
    stages: [
      { label: 'Migrate', detail: 'Move records in batches while the existing platform stays available.' },
      { label: 'Reconcile', detail: 'Check migrated data against the source before switching over.' },
      { label: 'Cut over', detail: 'Complete the migration with a planned transition to the new platform.' },
    ],
    id: 'data', label: 'Data', title: 'Every record accounted for.',
    description: 'Large-scale migrations with reconciliation before cutover. HDFC NetSafe moved 120M+ transaction records without downtime.',
    evidence: 'Migration · Reconciliation · Cutover', href: '/work/hdfc-netsafe', link: 'Explore HDFC NetSafe',
  },
  {
    stages: [
      { label: 'Test', detail: 'Exercise the system under load to understand its capacity.' },
      { label: 'Observe', detail: 'Use dashboards and alerts to identify changes in production behavior.' },
      { label: 'Recover', detail: 'Restore affected records and reconcile the results when incidents occur.' },
    ],
    id: 'reliability', label: 'Reliability', title: 'Ready for production.',
    description: 'Load testing, observability, and recovery. Work that keeps services dependable beyond the first release.',
    evidence: 'Capacity · Monitoring · Recovery', href: '/work/reliability', link: 'Explore reliability work',
  },
] as const;
