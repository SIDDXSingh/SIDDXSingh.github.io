export const site = {
  name: 'Siddharth Singh',
  role: 'Software Engineer',
  company: 'PayU',
  location: 'Bengaluru, India',
  email: 'siddxsingh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/siddxsingh',
  github: 'https://github.com/SIDDXSingh',
  resumePath: '/Siddharth-Singh-Resume.pdf',
  resumePage: '/resume',
  photo: '/photo.jpg',
  url: 'https://siddxsingh.github.io',
  heroTitle: 'I build the authentication and payment systems people use at checkout.',
  heroSubtitle:
    'Software Engineer at PayU in Bengaluru. I lead ICICI engineering work in Wibmo ACS and build issuer authentication, payment routing, and high-volume reliability for banks including ICICI, HDFC, and Axis.',
  summary:
    'Backend engineer with 3+ years at PayU. I design and ship Java and Spring Boot services for card authentication, payment routing, large-scale migrations, and production reliability across ICICI, HDFC, and Axis.',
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