export const site = {
  name: 'Siddharth Singh',
  role: 'Software Engineer',
  company: 'PayU',
  location: 'Bengaluru, India',
  email: 'siddxsingh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/siddxsingh',
  github: 'https://github.com/SIDDXSingh',
  resumePath: '/Siddharth-Singh-Resume.pdf',
  photo: '/photo.jpg',
  url: 'https://siddxsingh.github.io',
  heroTitle: 'I build the authentication and payment systems people use at checkout.',
  heroSubtitle:
    'Software Engineer at PayU. I lead the ICICI engineering pod in Wibmo ACS and work on FlashPay, passkeys, in-app bank approvals, routing, and high-volume reliability.',
  summary:
    'Backend engineer with 3+ years at PayU building Java and Spring Boot services for card authentication, payment routing, large-scale migrations, and production reliability across issuer banks including ICICI, HDFC, and Axis.',
} as const;

export const navLinks = [
  { href: '/#work', label: 'Work' },
  { href: '/#reliability', label: 'Reliability' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/lab', label: 'Lab' },
  { href: '/#contact', label: 'Contact' },
] as const;

export const systems = [
  'PayU',
  'Wibmo ACS',
  'Tridentity',
  'Axis Bank',
  'ICICI Bank',
  'HDFC Bank',
  'RuPay',
] as const;