export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  era: string;
  role: string;
  stack: string[];
  tags: string[];
  highlights: string[];
  context: string[];
  contribution: string[];
  architecture?: { leftTitle: string; left: string; rightTitle: string; right: string };
  flow?: string[];
  outcomes: string[];
  note?: string;
  cover?: string;
  images?: { src: string; alt: string; caption: string }[];
  imageSource?: { label: string; href: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'flashpay',
    title: 'FlashPay biometric checkout',
    tagline: 'Fingerprint and Face ID instead of SMS OTP on 3-D Secure',
    summary:
      'FlashPay lets a cardholder approve a payment with a device biometric inside the merchant app. I worked on issuer-side authentication and integrated it into the existing 3-D Secure challenge for participating banks.',
    era: 'Software Engineer · PayU / Wibmo',
    role: 'Built authentication APIs and integrated biometric checkout into the existing ACS challenge, with OTP as fallback.',
    stack: ['Java', 'Spring Boot', '3DS', 'Issuer authentication'],
    tags: ['Java', 'Spring Boot'],
    highlights: [
      'Biometric approval with device binding and OTP fallback',
      'Issuer integration for participating banks, including Axis and ICICI',
      'Added to the existing 3-D Secure challenge without rebuilding it',
    ],
    context: [
      'FlashPay is a publicly announced PayU and Wibmo biometric authentication product. Axis cardholders on Flipkart can approve payments with fingerprint or Face ID.',
      'The work sits across merchant checkout, issuer authentication, and bank partners. ACS already owned the 3-D Secure challenge; FlashPay is an additional method on that journey.',
      'Biometric checks stay on the device. The payment is approved only after the issuer authentication step succeeds.',
    ],
    architecture: {
      leftTitle: 'Customer experience',
      left: 'The cardholder registers once, then approves later payments with fingerprint or Face ID in the merchant app. OTP remains available if biometrics cannot complete.',
      rightTitle: 'Issuer authentication',
      right: 'The issuer ACS decides whether the biometric method can be used, completes 3-D Secure, and falls back to OTP when needed.',
    },
    contribution: [
      'Built core authentication APIs for registration and payment approval.',
      'Integrated biometric checkout into the existing ACS challenge for participating issuers.',
      'Supported issuer-specific registration needs, including additional database support for ICICI.',
      'Coordinated PayU, Wibmo, SDK, and bank teams on the customer journey and fallback behaviour.',
    ],
    flow: [
      'The customer starts a card payment and 3-D Secure begins.',
      'First-time users complete a one-time registration, including device binding.',
      'Returning users approve or decline with a device biometric.',
      'If biometrics are unavailable or fail, the journey falls back to OTP.',
    ],
    outcomes: [
      'Biometric authentication on production issuer rails',
      'OTP fallback kept for incomplete biometric journeys',
      'Issuer support extended across participating banks',
    ],
    cover: '/projects/flashpay/educate.png',
    imageSource: {
      label: 'PayU FlashPay iOS documentation',
      href: 'https://docs.payu.in/docs/3ds-20-flashpay-coupled-flow-ios-integration',
    },
    images: [
      { src: '/projects/flashpay/checkout.png', alt: 'FlashPay checkout with saved cards', caption: 'Checkout with saved payment options' },
      { src: '/projects/flashpay/card.png', alt: 'Eligible Axis Bank card selected for FlashPay', caption: 'Eligible card selected for payment' },
      { src: '/projects/flashpay/otp.png', alt: 'OTP screen with FlashPay biometric opt-in', caption: 'First payment uses OTP and offers biometric setup' },
      { src: '/projects/flashpay/biometric.png', alt: 'FlashPay biometric enrollment prompt', caption: 'Customer can set up fingerprint or Face ID' },
      { src: '/projects/flashpay/faceid.png', alt: 'Face ID prompt during FlashPay setup', caption: 'Device biometric is captured on the phone' },
      { src: '/projects/flashpay/device-setup.png', alt: 'FlashPay biometric setup in progress', caption: 'Biometric setup and mobile verification' },
      { src: '/projects/flashpay/device-success.png', alt: 'FlashPay setup completed', caption: 'Registration complete for later biometric payments' },
      { src: '/projects/flashpay/educate.png', alt: 'Returning FlashPay payment with Face ID or fingerprint', caption: 'Later payments can be approved with Face ID or fingerprint' },
      { src: '/projects/flashpay/success.png', alt: 'FlashPay payment success screen', caption: 'Payment completes after successful authentication' },
    ],
  },
  {
    slug: 'passkeys',
    title: 'WebAuthn passkeys',
    tagline: 'Phishing-resistant OTP alternative on ACS',
    summary:
      'I built a WebAuthn/FIDO2 passkey service for registration and authentication, then reused it for RuPay with issuer-side result handling on ACS.',
    era: 'Software Engineer · Wibmo ACS',
    role: 'Implemented passkey registration and authentication, then connected the service to the ACS challenge with OTP fallback.',
    stack: ['WebAuthn', 'FIDO2', 'Java', 'Spring Boot'],
    tags: ['Java', 'Spring Boot', 'WebAuthn'],
    highlights: [
      'Public-key credentials; the private key stays on the device',
      'OTP fallback when passkeys cannot complete',
      'Same service reused for RuPay authentication',
    ],
    context: [
      'Passkeys replace SMS OTP with a challenge-response using a public-key credential. The device holds the private key; the server verifies the signed result.',
      'Biometric or PIN unlock stays on the device. The backend never receives biometric templates.',
      'ACS offers the passkey method when eligible and falls back to OTP when it cannot complete.',
    ],
    contribution: [
      'Built passkey registration and authentication APIs on WebAuthn/FIDO2.',
      'Connected the service to ACS challenge handling, with OTP fallback.',
      'Reused the same APIs for RuPay authentication and issuer result reporting.',
    ],
    flow: [
      'ACS checks whether passkey authentication can be offered.',
      'The customer registers or authenticates with a device passkey.',
      'The backend verifies the passkey result.',
      'ACS completes 3-D Secure, or falls back to OTP if needed.',
    ],
    outcomes: [
      'Shared passkey service for in-house and RuPay paths',
      'OTP fallback for unsupported or incomplete journeys',
      'Phishing-resistant alternative inside the existing ACS challenge',
    ],
  },
  {
    slug: 'imobile',
    title: 'ICICI iMobile in-app approval',
    tagline: 'OTP alternative through the banking app',
    summary:
      'I designed ICICI iMobile approval on ACS: eligibility, in-app approval, and OTP fallback. This is design and integration work.',
    era: 'Software Engineer · Design & integration',
    role: 'Owned the design documents and led integration discussions with bank and internal teams.',
    stack: ['ACS', 'Out-of-band auth', 'HLD / LLD'],
    tags: ['Java'],
    highlights: [
      'HLD and LLD reviewed by architects',
      'In-app approval with OTP fallback',
      'Designed to fit the existing ACS challenge',
    ],
    context: [
      'Eligible card payments can offer SMS OTP or approval in the ICICI iMobile app.',
      'The design adds this choice to the existing authentication challenge.',
    ],
    contribution: [
      'Authored HLD and LLD, reviewed by architects.',
      'Led discussions on eligibility, approval, retry, and OTP fallback.',
      'Designed the journey so a late in-app approval cannot conflict with a completed OTP path.',
    ],
    flow: [
      'The customer chooses iMobile on an eligible payment.',
      'The customer approves the payment in the banking app.',
      'ACS completes 3-D Secure, or falls back to OTP if approval does not complete.',
    ],
    outcomes: ['Additive authentication choice on the existing ACS challenge'],
  },
  {
    slug: 'hdfc-kavach',
    title: 'HDFC Kavach in-app approval',
    tagline: 'Approve eligible payments in the HDFC app',
    summary:
      'I designed and integrated HDFC Kavach in-app approval on ACS, including the customer challenge, OTP fallback, and consent updates.',
    era: 'Software Engineer · PayU',
    role: 'Authored the design, implemented server-side challenge handling, and moved consent updates off the payment path.',
    stack: ['ACS', 'Java', 'Spring Boot', 'HLD / LLD'],
    tags: ['Java', 'Spring Boot'],
    highlights: [
      'Architecture-reviewed HLD and LLD',
      'In-app approval with OTP fallback',
      'Consent updates handled asynchronously',
    ],
    context: [
      'HDFC Kavach is HDFC Bank’s in-app authentication experience. On ACS, eligible card journeys can use in-app approval instead of SMS OTP.',
      'The ACS side offers the challenge, accepts the bank result, and keeps OTP available when the in-app path cannot complete.',
    ],
    contribution: [
      'Authored HLD and LLD and presented the design for architecture review.',
      'Led integration discussions with engineering and bank teams.',
      'Implemented server-side challenge handling and OTP fallback.',
      'Moved consent updates off the synchronous payment path.',
    ],
    flow: [
      'An eligible customer is offered Kavach approval.',
      'The customer approves in the HDFC app.',
      'ACS completes 3-D Secure, or falls back to OTP if needed.',
    ],
    outcomes: ['Extra Miles Award for HDFC Kavach integration', 'Consent updates moved off the payment path'],
  },
  {
    slug: 'hdfc-netsafe',
    title: 'HDFC NetSafe modernization',
    tagline: 'Virtual card platform scale-up and zero-downtime migration',
    summary:
      'I led two engineers through NetSafe modernization: platform upgrade, performance work, and a 120M+ record migration without downtime.',
    era: 'Software Engineer · Led 2 engineers',
    role: 'Led the upgrade, performance work, migration, and cutover reconciliation.',
    stack: ['Java', 'MySQL', 'Platform modernization'],
    tags: ['Java', 'MySQL'],
    highlights: [
      'Throughput from 40–50 to 400+ TPS; peak latency down 25–35%',
      '120M+ records migrated with reconciliation',
      'Zero-downtime cutover',
    ],
    context: [
      'NetSafe issues virtual card numbers so the real card is not exposed on merchant sites.',
      'The legacy platform needed modernization, concurrency work, and a database migration while production traffic continued.',
    ],
    contribution: [
      'Led two engineers through the platform upgrade, including compatibility fixes and validation.',
      'Improved performance-critical paths. Throughput rose from 40–50 to 400+ TPS and peak latency fell 25–35%.',
      'Migrated 120M+ records without downtime, with reconciliation before cutover.',
    ],
    flow: [
      'Upgrade and stabilize the platform while production continues.',
      'Migrate historical records and keep new changes in sync.',
      'Reconcile the data, then cut over without service downtime.',
    ],
    outcomes: ['Extra Miles Award for zero-downtime migration', '8–10× throughput improvement on the platform'],
  },
  {
    slug: 'maximizer',
    title: 'Maximizer payment routing',
    tagline: 'Configurable provider selection for higher success rates',
    summary:
      'As an associate engineer I built Maximizer routing: configurable provider selection, admin services, audit visibility, and card-operations automation.',
    era: 'Associate Software Engineer · PayU',
    role: 'Implemented routing rules, extracted admin services, and built audit and card-operations automation.',
    stack: ['Java 17', 'Spring Boot', 'Kafka', 'React'],
    tags: ['Java', 'Spring Boot', 'Kafka', 'React'],
    highlights: [
      '~20% higher success on high-value routing',
      'Business teams update rules without a code change',
      'Audit pipeline at 500K+ daily events',
    ],
    context: [
      'PayU Maximizer routes transactions across payment providers using business rules such as amount, traffic split, and fallback.',
      'The goal was better payment outcomes and less engineering involvement in routine rule changes.',
    ],
    contribution: [
      'Built a configuration-driven routing engine. High-value payment success rose about 20%.',
      'Extracted routing into Java 17 Spring Boot services with an admin panel so business teams can change rules without a release.',
      'Built an audit pipeline at 500K+ daily events and used the data to study provider failures.',
      'Automated bulk card operations, cutting manual effort by about 80%.',
    ],
    outcomes: [
      'Less engineering time spent on routine routing changes',
      'Audit visibility for provider failures',
      'Faster card-operations workflow for bulk updates',
    ],
  },
  {
    slug: 'reliability',
    title: 'Production reliability and scale',
    tagline: 'Migrations, recovery, automation, and observability',
    summary:
      'Beyond feature work I lead the ICICI pod, migrated 95M+ records, supported ACS load testing before festive sales, recovered 1M+ authentication records, and added test automation plus production dashboards.',
    era: 'Software Engineer · Wibmo ACS',
    role: 'Pod lead for ICICI delivery, plus migration, recovery, test automation, and observability work.',
    stack: ['Java', 'Kafka', 'Automation', 'Observability'],
    tags: ['Java', 'Kafka'],
    highlights: [
      '95M+ ICICI records migrated and reconciled',
      'ACS load tests from ~150 to ~1,000 TPS as a team result',
      'Recovery of 1M+ authentication records',
    ],
    context: [
      'Issuer-scale ACS work includes festive-sale capacity, recovery, test automation, and production visibility.',
      'Load-test throughput is a team result and is not the same as sustained production traffic.',
    ],
    contribution: [
      'Lead the ICICI pod: mentor two junior engineers, own design reviews, and coordinate delivery.',
      'Built a migration utility for 95M+ ICICI records, with batch processing and reconciliation.',
      'Took part in ACS load testing and tuning before major festive sales. Tested throughput rose from about 150 to about 1,000 TPS.',
      'Built a recovery utility so 1M+ payment authentication records could be reconciled.',
      'Introduced API automation across ACS modules, reducing testing effort by more than 60%.',
      'Built 15+ production dashboards with alerting for operations teams.',
    ],
    outcomes: [
      'Tested capacity headroom before major sale events',
      'Faster regression validation and stronger production visibility',
      'Recovered authentication data needed for payment reconciliation',
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}