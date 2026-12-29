export type Metric = { value: string; label: string; hint: string; href: string };

export const impactMetrics: Metric[] = [
  { value: '120M+', label: 'Records migrated', hint: 'HDFC NetSafe migration without downtime', href: '/work/hdfc-netsafe' },
  { value: '8×', label: 'Throughput improvement', hint: '40–50 to 400+ TPS after platform modernization', href: '/work/hdfc-netsafe' },
  { value: '500K+', label: 'Daily audit events', hint: 'Kafka pipeline for routing and provider analysis', href: '/work/maximizer' },
];
