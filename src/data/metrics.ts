export type Metric = {
  value: string;
  numeric?: number;
  suffix?: string;
  label: string;
  hint: string;
};

export const impactMetrics: Metric[] = [
  {
    value: '3+',
    label: 'Years in production payments',
    hint: 'PayU, July 2023 – present',
  },
  {
    value: '8',
    numeric: 8,
    suffix: 'x',
    label: 'NetSafe throughput gain',
    hint: '40–50 to 400+ TPS after platform modernization',
  },
  {
    value: '120',
    numeric: 120,
    suffix: 'M+',
    label: 'Records migrated without downtime',
    hint: 'HDFC NetSafe SQL Server to MySQL',
  },
  {
    value: '1,000',
    numeric: 1000,
    label: 'TPS in ACS load tests',
    hint: 'Team effort before Big Billion Days and Great Indian Festival',
  },
  {
    value: '20',
    numeric: 20,
    suffix: '%',
    label: 'Higher success on high-value routing',
    hint: 'Maximizer configurable routing engine',
  },
];