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
  heroOpening: 'I build',
  heroSubject: 'distributed systems',
  heroConclusion: 'for scale and reliability.',
  heroSubtitle:
    'I’m Siddharth, a software engineer at PayU. I build backend services, event-driven systems, and large-scale data migrations, with experience across payment and authentication platforms.',
  summary:
    'Siddharth Singh is a backend and distributed-systems engineer at PayU, building Java services, event-driven systems, large-scale data migrations, and reliable payment and authentication platforms.',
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

export const mobileNavLinks = [
  ...navLinks.slice(0, 3),
  { href: '/#education', label: 'Education' },
  ...navLinks.slice(3),
] as const;
