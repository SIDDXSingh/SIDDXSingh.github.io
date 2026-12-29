import type { LogoKey } from './logos';
export type SkillIconName = 'systems' | 'nodes' | 'code' | 'branches' | 'cycle' | 'layers' | 'database' | 'shield';
export type SkillItem = {
  name: string;
  detail: string;
  logo?: LogoKey;
  icon?: SkillIconName;
  aliases?: string;
  tags?: string[];
  resumeLabel?: string;
  inResume?: boolean;
};
export type SkillGroup = {
  id: string;
  title: string;
  label: string;
  description: string;
  items: SkillItem[];
  inResume?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    "id": "engineering",
    "title": "Core competencies",
    "label": "Engineering",
    "description": "Architecture, fundamentals, and reliable execution.",
    "items": [
      {
        "name": "Data Structures & Algorithms (DSA)",
        "detail": "Data structures, algorithmic problem-solving, and performance-critical logic.",
        "icon": "nodes"
      },
      {
        "name": "System Design (HLD/LLD)",
        "detail": "High-level and low-level designs reviewed with architects.",
        "icon": "systems"
      },
      {
        "name": "Microservices",
        "detail": "Service boundaries and extraction of routing and administration services.",
        "icon": "systems"
      },
      {
        "name": "REST APIs",
        "detail": "Service contracts, request handling, timeouts, and fallback behavior.",
        "icon": "code"
      },
      {
        "name": "Distributed Systems",
        "detail": "Services, asynchronous communication, and consistency across backend workflows.",
        "icon": "systems"
      },
      {
        "name": "Concurrency",
        "detail": "Coordinating parallel work and addressing application bottlenecks.",
        "icon": "branches"
      },
      {
        "name": "Multithreading",
        "detail": "Java thread pools for parallel migration batches.",
        "icon": "branches"
      },
      {
        "name": "CI/CD",
        "detail": "Build, test, and release pipelines for backend services.",
        "icon": "cycle"
      },
      {
        "name": "Event-Driven Architecture (EDA)",
        "detail": "Kafka-based audit events, consent updates, and recovery workflows.",
        "icon": "branches"
      },
      {
        "name": "Object-Oriented Design & Programming (OOD/OOP)",
        "detail": "Object modelling, encapsulation, and maintainable service code.",
        "icon": "layers"
      },
      {
        "name": "SOLID Principles",
        "detail": "Design principles for cohesive, extensible software.",
        "icon": "layers"
      },
      {
        "name": "Design Patterns",
        "detail": "Reusable approaches to common software-design problems.",
        "icon": "layers"
      }
    ]
  },
  {
    "id": "languages",
    "title": "Programming languages",
    "label": "Languages",
    "description": "The languages behind services, queries, and experiments.",
    "items": [
      {
        "name": "Java",
        "detail": "Primary language for backend services, migrations, and operational utilities.",
        "logo": "java"
      },
      {
        "name": "C++",
        "detail": "Coursework, algorithms, and programming practice.",
        "logo": "cplusplus"
      },
      {
        "name": "Python",
        "detail": "Machine-learning notebooks, computer-vision scripts, and experiments.",
        "logo": "python"
      },
      {
        "name": "JavaScript",
        "detail": "Administration and interface work alongside backend services.",
        "logo": "javascript"
      },
      {
        "name": "SQL",
        "detail": "Queries, migration mappings, reconciliation, and provider-failure analysis.",
        "icon": "database"
      }
    ]
  },
  {
    "id": "frameworks",
    "title": "Frameworks & libraries",
    "label": "Frameworks",
    "description": "Application frameworks from service APIs to administration UIs.",
    "items": [
      {
        "name": "Spring Boot",
        "detail": "Microservices, authentication APIs, and batch-migration utilities.",
        "logo": "spring"
      },
      {
        "name": "Hibernate",
        "detail": "Object-relational mapping and persistence in backend services.",
        "logo": "hibernate"
      },
      {
        "name": "J2EE",
        "detail": "Java enterprise application development.",
        "logo": "java"
      },
      {
        "name": "Vert.x",
        "detail": "Asynchronous bulk card operations and real-time card-status updates.",
        "logo": "vertx"
      },
      {
        "name": "JBoss",
        "detail": "Application-server upgrades during NetSafe modernization.",
        "logo": "jboss"
      },
      {
        "name": "ReactJS",
        "detail": "Administration interfaces for card-operations workflows.",
        "logo": "react",
        "aliases": "React"
      }
    ]
  },
  {
    "id": "data",
    "title": "Databases & caching",
    "label": "Data",
    "description": "Relational stores, documents, and short-lived application state.",
    "items": [
      {
        "name": "MySQL",
        "detail": "Relational persistence and the target of the NetSafe migration.",
        "logo": "mysql"
      },
      {
        "name": "MS SQL Server",
        "detail": "Legacy NetSafe data, type mappings, and change capture before cutover.",
        "logo": "sqlserver",
        "aliases": "MSSQL Microsoft SQL Server"
      },
      {
        "name": "PostgreSQL",
        "detail": "Relational data modelling and SQL.",
        "logo": "postgres"
      },
      {
        "name": "Oracle",
        "detail": "Card-registration persistence alongside MySQL.",
        "logo": "oracle"
      },
      {
        "name": "MongoDB",
        "detail": "Document-oriented storage and querying.",
        "logo": "mongo"
      },
      {
        "name": "Redis",
        "detail": "Authentication challenges, retry limits, and time-sensitive approval state.",
        "logo": "redis"
      }
    ]
  },
  {
    "id": "infrastructure",
    "title": "DevOps & infrastructure",
    "label": "Infrastructure",
    "description": "Messaging, delivery tooling, and cloud environments.",
    "items": [
      {
        "name": "Apache Kafka",
        "detail": "Audit pipelines, batched consent updates, retries, and recovery.",
        "logo": "kafka"
      },
      {
        "name": "Docker",
        "detail": "Container packaging in the backend delivery stack.",
        "logo": "docker"
      },
      {
        "name": "Kubernetes",
        "detail": "Container-orchestration exposure in cloud environments.",
        "logo": "kubernetes"
      },
      {
        "name": "Jenkins",
        "detail": "Continuous integration and delivery for backend services.",
        "logo": "jenkins"
      },
      {
        "name": "AWS",
        "detail": "Cloud infrastructure: EC2, S3, EKS, and ElastiCache.",
        "logo": "aws",
        "resumeLabel": "AWS (EC2, S3, EKS, ElastiCache)",
        "tags": [
          "EC2",
          "S3",
          "EKS",
          "ElastiCache"
        ]
      },
      {
        "name": "Linux",
        "detail": "Runtime troubleshooting, service operations, and debugging.",
        "logo": "linux"
      }
    ]
  },
  {
    "id": "testing",
    "title": "Testing & observability",
    "label": "Testing",
    "description": "Checks and operational visibility that support production work.",
    "items": [
      {
        "name": "Karate",
        "detail": "Automated API testing across ACS services and modules; over 60% less testing effort.",
        "logo": "karate"
      },
      {
        "name": "Kibana",
        "detail": "Log analysis and merchant-metric dashboards.",
        "logo": "kibana"
      },
      {
        "name": "Grafana",
        "detail": "Production dashboards with operational and on-call alerts.",
        "logo": "grafana"
      }
    ]
  },
  {
    "id": "ml",
    "title": "Machine learning",
    "label": "ML",
    "description": "Libraries used for earlier projects and experimentation.",
    "items": [
      {
        "name": "PyTorch",
        "detail": "Autoencoders, GANs, object detection, and segmentation experiments.",
        "logo": "pytorch"
      },
      {
        "name": "TensorFlow",
        "detail": "Machine-learning models and training workflows.",
        "logo": "tensorflow"
      },
      {
        "name": "NumPy",
        "detail": "Numerical computing and array-based data processing.",
        "logo": "numpy"
      },
      {
        "name": "Pandas",
        "detail": "Tabular data preparation and analysis.",
        "logo": "pandas"
      },
      {
        "name": "OpenCV",
        "detail": "Earlier projects in sign-language detection, tracking, and classical vision.",
        "logo": "opencv",
        "inResume": false
      }
    ]
  },
  {
    "id": "identity",
    "title": "Payments & identity",
    "label": "Identity",
    "description": "Domain experience applied to authentication and payment platforms.",
    "inResume": false,
    "items": [
      {
        "name": "EMV 3-D Secure",
        "detail": "Issuer authentication challenges and OTP fallback.",
        "icon": "shield"
      },
      {
        "name": "WebAuthn / FIDO2 / Passkeys",
        "detail": "Passkey registration, authentication, and assertion verification.",
        "logo": "webauthn"
      },
      {
        "name": "MFA & device binding",
        "detail": "Biometric checkout and bank-app approvals tied to a verified device.",
        "icon": "shield"
      },
      {
        "name": "Payment routing",
        "detail": "Configurable provider selection, traffic allocation, and fallback.",
        "icon": "branches"
      }
    ]
  }
];

export const resumeSkillGroups = skillGroups.filter((group) => group.inResume !== false).map((group) => ({
  label: group.title,
  value: group.items.filter((item) => item.inResume !== false).map((item) => item.resumeLabel ?? item.name).join(', '),
}));
