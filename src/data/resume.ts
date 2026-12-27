export const resume = {
  summary:
    'Backend Software Development Engineer with 3+ years at PayU designing highly concurrent payment systems with Java and Spring Boot. Worked on issuer authentication for Axis Bank and ICICI Bank with PayU and Wibmo teams. Modernized HDFC NetSafe, increasing throughput more than eightfold and migrating 120M+ transaction records without downtime.',
  experience: [
    {
      org: 'PayU',
      location: 'Bengaluru, India',
      role: 'Software Engineer',
      period: 'July 2025 – Present',
      groups: [
        {
          title: 'Wibmo ACS — EMV 3-D Secure authentication',
          bullets: [
            'Lead the ACS engineering work for ICICI Bank, mentoring two junior engineers and overseeing design, reviews, and delivery.',
            'Designed and integrated bank-app approval journeys for ICICI and HDFC, with OTP fallback.',
            'Built FlashPay authentication APIs and integrated biometric checkout into 3-D Secure for Axis Bank and ICICI Bank.',
            'Implemented WebAuthn passkey registration and authentication, and reused the service for RuPay.',
            'Contributed to ACS load testing and performance tuning ahead of major festive sales. Tested throughput rose from 150 to about 1,000 transactions per second.',
            'Migrated and reconciled 95M+ ICICI Bank records.',
            'Recovered 1M+ payment authentication records so they could be reconciled.',
            'Introduced automated API testing across ACS modules, reducing testing effort by over 60%.',
            'Built 15+ production dashboards with operational alerts.',
          ],
        },
        {
          title: 'HDFC NetSafe — Virtual card platform',
          bullets: [
            'Led a two-engineer team modernizing the virtual card platform and addressing concurrency bottlenecks.',
            'Improved platform performance during the upgrade. Throughput rose from 40–50 to 400+ transactions per second and peak latency fell by 25–35%.',
            'Migrated 120M+ transaction records without downtime, with reconciliation before cutover.',
          ],
        },
      ],
    },
    {
      org: 'PayU',
      location: 'Bengaluru, India',
      role: 'Associate Software Engineer',
      period: 'July 2023 – July 2025',
      groups: [
        {
          title: 'Maximizer payment routing and card operations',
          bullets: [
            'Designed a configurable routing engine that selected payment providers by transaction amount, traffic allocation, and provider rules, increasing success on high-value payments by 20%.',
            'Extracted routing into Java 17 and Spring Boot services so business teams could update rules without a code change.',
            'Built an audit pipeline for 500K+ daily events and used the data to study provider failures.',
            'Automated bulk card operations, reducing manual effort by 80%.',
          ],
        },
      ],
    },
  ],
  education: {
    school: 'Visvesvaraya National Institute of Technology',
    location: 'Nagpur, India',
    degree: 'Bachelor of Technology (B.Tech) in Civil Engineering',
    period: 'July 2019 – July 2023',
  },
  skills: [
    {
      label: 'Core competencies',
      value:
        'Data structures and algorithms, system design (HLD/LLD), object-oriented design, design patterns, distributed systems, event-driven architecture, concurrency, CI/CD',
    },
    {
      label: 'Languages and frameworks',
      value: 'Java, SQL, C++, Python, JavaScript, Spring Boot, Hibernate, Vert.x, React',
    },
    {
      label: 'Backend and data',
      value: 'REST APIs, microservices, multithreading, Apache Kafka, Redis, MySQL, Oracle, SQL Server, PostgreSQL',
    },
    {
      label: 'Testing and infrastructure',
      value: 'API automation, Kibana, Grafana, Docker, Kubernetes, Jenkins, AWS, Linux',
    },
    {
      label: 'Payments and identity',
      value: 'EMV 3DS, multi-factor authentication (MFA), WebAuthn, FIDO2, passkeys',
    },
  ],
  achievements: [
    'Extra Miles Award — HDFC NetSafe for the zero-downtime database migration.',
    'Extra Miles Award — HDFC Kavach for integrating in-app payment approvals.',
  ],
} as const;