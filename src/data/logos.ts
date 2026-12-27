export type LogoAsset = {
  src: string;
  alt: string;
  wide?: boolean;
  darkSrc?: string;
};

export const logos = {
  payu: { src: '/logos/payu-light.svg', darkSrc: '/logos/payu-inverse.svg', alt: 'PayU', wide: true },
  wibmo: { src: '/logos/wibmo.png', alt: 'Wibmo PayU', wide: true },
  icici: { src: '/logos/icicibank.svg', alt: 'ICICI Bank' },
  hdfc: { src: '/logos/hdfcbank.svg', alt: 'HDFC Bank' },
  axis: { src: '/logos/axisbank.svg', alt: 'Axis Bank' },
  rupay: { src: '/logos/rupay.svg', alt: 'RuPay', wide: true },
  vnit: { src: '/logos/vnit.png', alt: 'VNIT Nagpur' },
  spring: { src: '/logos/springboot.svg', alt: 'Spring Boot' },
  kafka: { src: '/logos/apachekafka.svg', alt: 'Apache Kafka' },
  redis: { src: '/logos/redis.svg', alt: 'Redis' },
  mysql: { src: '/logos/mysql.svg', alt: 'MySQL', wide: true },
  oracle: { src: '/logos/oracle.svg', alt: 'Oracle', wide: true },
  postgres: { src: '/logos/postgresql.svg', alt: 'PostgreSQL' },
  mongo: { src: '/logos/mongodb.svg', alt: 'MongoDB' },
  docker: { src: '/logos/docker.svg', alt: 'Docker' },
  kubernetes: { src: '/logos/kubernetes.svg', alt: 'Kubernetes' },
  jenkins: { src: '/logos/jenkins.svg', alt: 'Jenkins' },
  grafana: { src: '/logos/grafana.svg', alt: 'Grafana' },
  kibana: { src: '/logos/kibana.svg', alt: 'Kibana' },
  github: { src: '/logos/github.svg', alt: 'GitHub' },
  linkedin: { src: '/logos/linkedin.svg', alt: 'LinkedIn' },
  python: { src: '/logos/python.svg', alt: 'Python' },
  react: { src: '/logos/react.svg', alt: 'React' },
  hibernate: { src: '/logos/hibernate.svg', alt: 'Hibernate' },
  vertx: { src: '/logos/eclipsevertdotx.svg', alt: 'Eclipse Vert.x' },
  opencv: { src: '/logos/opencv.svg', alt: 'OpenCV' },
  pytorch: { src: '/logos/pytorch.svg', alt: 'PyTorch' },
  javascript: { src: '/logos/javascript.svg', alt: 'JavaScript' },
  cplusplus: { src: '/logos/cplusplus.svg', alt: 'C++' },
  linux: { src: '/logos/linux.svg', alt: 'Linux' },
  webauthn: { src: '/logos/webauthn.svg', alt: 'WebAuthn' },
  java: { src: '/logos/java.svg', alt: 'Java' },
  sqlserver: { src: '/logos/microsoftsqlserver.svg', alt: 'MSSQL' },
  aws: { src: '/logos/amazonaws.svg', alt: 'AWS', wide: true },
  emv: { src: '/logos/emv.svg', alt: 'EMV 3-D Secure' },
  oob: { src: '/logos/oob.svg', alt: 'Out-of-band authentication' },
  routing: { src: '/logos/routing.svg', alt: 'Payment routing' },
  issuers: { src: '/logos/issuers.svg', alt: 'Issuer integrations' },
  reconciliation: { src: '/logos/reconciliation.svg', alt: 'Reconciliation' },
  rest: { src: '/logos/rest.svg', alt: 'REST APIs' },
  microservices: { src: '/logos/microservices.svg', alt: 'Microservices' },
  concurrency: { src: '/logos/concurrency.svg', alt: 'Concurrency' },
  modernization: { src: '/logos/modernization.svg', alt: 'Platform modernization' },
  session: { src: '/logos/session.svg', alt: 'Session security' },
  integrity: { src: '/logos/integrity.svg', alt: 'Payload integrity' },
  encryption: { src: '/logos/encryption.svg', alt: 'Encryption' },
  keyexchange: { src: '/logos/keyexchange.svg', alt: 'Key exchange' },
  signature: { src: '/logos/signature.svg', alt: 'Signature verification' },
  devicebinding: { src: '/logos/devicebinding.svg', alt: 'Device binding' },
  apiautomation: { src: '/logos/apiautomation.svg', alt: 'API automation' },
  cicd: { src: '/logos/cicd.svg', alt: 'CI/CD' },
  sql: { src: '/logos/sql.svg', alt: 'SQL' },
  systemdesign: { src: '/logos/systemdesign.svg', alt: 'System design' },
} as const satisfies Record<string, LogoAsset>;

export type LogoKey = keyof typeof logos;

export const stackLogo: Record<string, LogoKey> = {
  'Spring Boot': 'spring',
  Redis: 'redis',
  MySQL: 'mysql',
  Oracle: 'oracle',
  Kafka: 'kafka',
  React: 'react',
  'Vert.x': 'vertx',
  WebAuthn: 'webauthn',
  FIDO2: 'webauthn',
  Grafana: 'grafana',
  Kibana: 'kibana',
};

export const partnerLogos: LogoKey[] = ['payu', 'wibmo', 'icici', 'hdfc', 'axis', 'rupay'];