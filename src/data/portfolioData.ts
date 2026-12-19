export interface CityHotspot {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
  detail: string;
  metrics: { label: string; value: string }[];
  x: number;
  y: number;
  icon: 'origin' | 'craft' | 'philosophy' | 'beyond';
}

export interface RailwayStation {
  id: string;
  year: string;
  shortLabel: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  trackProgress: number;
  trainScale: number;
  signalState: 'green' | 'amber' | 'red';
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  badge: string;
  detail: string;
  image: string;
}

export interface SkillStar {
  id: string;
  label: string;
  shortLabel: string;
  kanji: string;
  x: number;
  y: number;
  size: 'lg' | 'md' | 'sm';
  description: string;
  years: string;
  tools: string[];
  connectedTo: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  metrics: string;
}

export const PROFILE = {
  fullName: 'Navuluri Karthik Reddy',
  initials: 'KR',
  shortName: 'Karthik Reddy',
  role: 'Desktop Support Associate',
  location: 'Vijayawada, India',
  workLocation: 'Hyderabad, India',
  phone: '+91 9014630312',
  email: 'karthikreddynavuluri@gmail.com',
  linkedin: 'https://www.linkedin.com/in/n-karthik-reddy',
  summary:
    'Customer-focused and detail-oriented Desktop Support Associate with 11 months of hands-on experience provisioning, maintaining, and troubleshooting IT infrastructure across Windows and Linux environments.',
};

export const CHAPTERS = [
  { id: 'home', number: '01', label: 'THE SKY', jp: '空', nav: 'HOME' },
  { id: 'celestial', number: '01', label: 'THE CELESTIAL JOURNEY', jp: '星雲', nav: '' },
  { id: 'story', number: '01', label: 'THE ORIGIN', jp: '紐', nav: '' },
  { id: 'about', number: '02', label: 'THE CITY', jp: '都市', nav: 'ABOUT' },
  { id: 'experience', number: '03', label: 'THE RAILWAY', jp: '鉄道', nav: 'EXPERIENCE' },
  { id: 'education', number: '03', label: 'THE WINDOW SEAT', jp: '学', nav: '' },
  { id: 'skills', number: '04', label: 'THE STARS', jp: '星', nav: 'SKILLS' },
  { id: 'red-thread', number: '05', label: 'THE RED THREAD', jp: '糸', nav: '' },
  { id: 'projects', number: '06', label: 'THE WORK', jp: '作品', nav: 'PROJECTS' },
  { id: 'contact', number: '07', label: 'THE DESTINATION', jp: '約束', nav: 'CONTACT' },
] as const;

export const NAV_ITEMS = [
  { label: 'HOME', href: '#home', sectionIds: ['home', 'celestial', 'story'] },
  { label: 'ABOUT', href: '#about', sectionIds: ['about'] },
  { label: 'EXPERIENCE', href: '#experience', sectionIds: ['experience', 'education'] },
  { label: 'SKILLS', href: '#skills', sectionIds: ['skills'] },
  { label: 'PROJECTS', href: '#projects', sectionIds: ['red-thread', 'projects'] },
  { label: 'CONTACT', href: '#contact', sectionIds: ['contact'] },
];

export const CITY_HOTSPOTS: CityHotspot[] = [
  {
    id: 'profile',
    label: 'Profile',
    eyebrow: 'CHAPTER 02 · PROFILE',
    title: 'IT Infrastructure & Support',
    summary:
      'Customer-focused and detail-oriented Desktop Support Associate with 11 months of hands-on experience provisioning, maintaining, and troubleshooting enterprise IT infrastructure.',
    detail:
      'Proven track record resolving hardware, software, and network issues across Windows and Linux environments while optimizing local workstation performance for minimal downtime.',
    metrics: [
      { label: 'Experience', value: '11 Mos' },
      { label: 'Tickets/Day', value: '25+' },
      { label: 'Base', value: 'Vijayawada' },
    ],
    x: 47,
    y: 52,
    icon: 'origin',
  },
  {
    id: 'operations',
    label: 'Wipro Ops',
    eyebrow: 'CHAPTER 02 · OPERATIONS',
    title: 'Active Directory & OS Deployment',
    summary:
      'Experienced managing user accounts, permissions, and access controls via Active Directory alongside OS imaging and new-hire onboarding within strict SLA timelines.',
    detail:
      'Collaborates seamlessly with Level 2 and Level 3 teams while maintaining antivirus updates, patch management, and reliable data backup compliance.',
    metrics: [
      { label: 'Company', value: 'Wipro' },
      { label: 'City', value: 'Hyderabad' },
      { label: 'SLA Focus', value: 'L1 / L2 / L3' },
    ],
    x: 62,
    y: 44,
    icon: 'craft',
  },
  {
    id: 'iot',
    label: 'IoT Passion',
    eyebrow: 'CHAPTER 02 · INNOVATION',
    title: 'Hands-On Hardware & IoT',
    summary:
      'Backed by a BTech in Electronics and Communication Engineering, I love bridging circuits, microcontrollers, MQTT telemetry, and clean web interfaces.',
    detail:
      'From smart hydroponics and automated kitchens to GPS emergency safety hardware, every build solves a practical real-world challenge.',
    metrics: [
      { label: 'Degree', value: 'BTech ECE' },
      { label: 'CGPA', value: '7.50 / 10' },
      { label: 'Member', value: 'IETE' },
    ],
    x: 34,
    y: 66,
    icon: 'philosophy',
  },
  {
    id: 'beyond',
    label: 'Languages',
    eyebrow: 'CHAPTER 02 · BEYOND WORK',
    title: 'Languages & Community',
    summary:
      'Communicates clearly across diverse teams in English (IELTS Band 6.0), Telugu (Native), and Hindi, paired with active participation in technical expos.',
    detail:
      'Interests include IT System Management, IoT Innovations, and Data-Driven Decision Making. Active IETE member (CNo: 0869955).',
    metrics: [
      { label: 'IELTS', value: 'Band 6.0' },
      { label: 'Languages', value: '3 Spoken' },
      { label: 'IETE CNo', value: '0869955' },
    ],
    x: 74,
    y: 59,
    icon: 'beyond',
  },
];

export const RAILWAY_STATIONS: RailwayStation[] = [
  {
    id: 'workshops',
    year: '2021',
    shortLabel: '2021 · Workshops',
    role: 'Engineering Foundations & Workshops',
    company: 'ALIET · ECE Labs',
    period: 'Sep 2021 — Aug 2023',
    location: 'Vijayawada, India',
    summary:
      'Began BTech in Electronics & Communication Engineering and actively explored practical electronics, semiconductor design, and emerging compute.',
    highlights: [
      'Completed hands-on workshops in PCB Design & VLSI Research',
      'Explored Machine Learning fundamentals and CCAWS programs',
      'Built early embedded safety circuit (Self-Defense System, Feb 2023)',
      'Joined IETE (Institute of Electronics and Telecommunications · CNo: 0869955)',
    ],
    stack: ['PCB Design', 'VLSI', 'Arduino Uno', 'C Language', 'ML Basics'],
    trackProgress: 12,
    trainScale: 1.0,
    signalState: 'green',
  },
  {
    id: 'internships',
    year: '2023',
    shortLabel: '2023 · Internships',
    role: 'Technical Internships & Project Expos',
    company: 'DS · ML · Drone Tech',
    period: 'Jan 2023 — Aug 2024',
    location: 'Vijayawada, India',
    summary:
      'Expanded from hardware into data science, machine learning, drone technology, and web development while showcasing projects at inter-college expos.',
    highlights: [
      'Completed internships in Data Science, Machine Learning & Drone Technology',
      'Presented projects at Project EXPOS (ALIET, VRSEC) and Epistemicon',
      'Built and launched the responsive Crop Hub wholesale web app (Oct 2023)',
      'Active contributor to the IETE Student Forum technical events',
    ],
    stack: ['Data Science', 'Machine Learning', 'Drone Tech', 'HTML / CSS / JS', 'Firebase'],
    trackProgress: 38,
    trainScale: 1.06,
    signalState: 'green',
  },
  {
    id: 'iot-builds',
    year: '2024',
    shortLabel: '2024 · IoT Builds',
    role: 'Hardware & Firmware Developer',
    company: 'Academic IoT Projects',
    period: 'Sep 2024 — Feb 2025',
    location: 'Vijayawada, India',
    summary:
      'Led sensor integration, MQTT telemetry, and firmware automation for smart kitchen and precision hydroponic agriculture systems.',
    highlights: [
      'Delivered IoT Kitchen Automation 10% ahead of schedule using ESP8266 & Blynk',
      'Integrated real-time MQTT telemetry, relays, temperature & motion sensors',
      'Developed Smart Hydroponics monitoring with DHT11, pH & water level sensors',
      'Coordinated project timelines and automated pump/fan actuator controls',
    ],
    stack: ['ESP8266', 'MQTT', 'Blynk IoT', 'Arduino IDE', 'Sensors & Relays'],
    trackProgress: 66,
    trainScale: 1.12,
    signalState: 'amber',
  },
  {
    id: 'wipro',
    year: '2025',
    shortLabel: '2025 · Wipro',
    role: 'Desktop Support Associate',
    company: 'Wipro',
    period: 'July 2025 — Nov 2026',
    location: 'Hyderabad, India',
    summary:
      'Providing reliable end-to-end IT infrastructure support across Windows and Linux workstations, keeping business operations running with minimal downtime.',
    highlights: [
      'Resolved an average of 25+ tickets per day across hardware, software & network',
      'Managed user accounts, permissions & access controls using Active Directory',
      'Assisted OS imaging and deployment for employee onboarding within SLA timelines',
      'Maintained security compliance: antivirus updates, patch management & backups',
      'Escalated complex incidents smoothly with Level 2 / Level 3 engineering teams',
    ],
    stack: ['Windows OS', 'Linux', 'Active Directory', 'ITIL / Ticketing', 'TCP/IP · DNS · DHCP'],
    trackProgress: 92,
    trainScale: 1.18,
    signalState: 'red',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'btech',
    title: 'BTech, Electronics & Communication Engineering',
    institution: 'Andhra Loyola Institute of Engineering and Technology',
    period: 'Sep 2021 — May 2025',
    badge: 'CGPA: 7.50 / 10.0',
    detail: 'Vijayawada · Focused on embedded systems, IoT innovations, PCB/VLSI workshops, and practical computing.',
    image: './images/railway-sakura.jpg',
  },
  {
    id: 'intermediate',
    title: 'Intermediate Education',
    institution: 'Andhra Loyola College',
    period: 'Jun 2019 — Feb 2021',
    badge: 'SCORE: 71.7%',
    detail: 'Vijayawada · Built strong analytical foundations across mathematics, physics, and core sciences.',
    image: './images/skills-constellation.jpg',
  },
  {
    id: 'ssc',
    title: 'Secondary School Certificate (SSC)',
    institution: 'Aravinda High School',
    period: 'Jun 2014 — Mar 2019',
    badge: 'SCORE: 88.8%',
    detail: 'Kunchanapalli · Graduated with strong academic distinction and curiosity for hands-on technology.',
    image: './images/finale-twilight.jpg',
  },
];

export const SKILL_STARS: SkillStar[] = [
  {
    id: 'os-support',
    label: 'OS & Desktop Support',
    shortLabel: 'OS & DESKTOP SUPPORT',
    kanji: '光',
    x: 34,
    y: 44,
    size: 'lg',
    description: 'Provisioning, diagnosing, and tuning Windows and Linux endpoints to eliminate downtime.',
    years: 'Wipro · 11 Mos',
    tools: ['Windows OS', 'Linux Desktop', 'OS Imaging', 'Remote Support', 'Hardware Diagnostics', 'Workstation Tuning'],
    connectedTo: ['ad-itsm', 'networking', 'strengths'],
  },
  {
    id: 'ad-itsm',
    label: 'Identity & ITSM',
    shortLabel: 'IDENTITY & ITSM',
    kanji: '縁',
    x: 50,
    y: 34,
    size: 'md',
    description: 'Secure account provisioning, SLA-driven ticket resolution, and structured L2/L3 escalation.',
    years: '25+ Tickets / Day',
    tools: ['Active Directory', 'Access Controls', 'ITIL / Ticketing', 'SLA Onboarding', 'L2 / L3 Escalation', 'User Permissions'],
    connectedTo: ['os-support', 'networking', 'security', 'strengths'],
  },
  {
    id: 'networking',
    label: 'Networking & Hardware',
    shortLabel: 'NETWORKING & HARDWARE',
    kanji: '流',
    x: 66,
    y: 42,
    size: 'lg',
    description: 'Diagnosing connectivity fundamentals and keeping enterprise desktops, laptops, and printers online.',
    years: 'Enterprise Support',
    tools: ['TCP/IP', 'DNS', 'DHCP', 'Desktop & Laptops', 'Printer Setup', 'Peripheral Care'],
    connectedTo: ['ad-itsm', 'security', 'iot'],
  },
  {
    id: 'iot',
    label: 'IoT & Embedded Systems',
    shortLabel: 'IOT & EMBEDDED',
    kanji: '速',
    x: 53,
    y: 58,
    size: 'lg',
    description: 'Designing microcontroller circuits with real-time MQTT telemetry, sensors, and cloud mobile control.',
    years: 'BTech ECE',
    tools: ['Arduino Uno', 'ESP8266', 'Blynk IoT', 'MQTT', 'GPS Neo-6M', 'Sensors & Relays'],
    connectedTo: ['networking', 'web-dev', 'strengths'],
  },
  {
    id: 'security',
    label: 'Security & Compliance',
    shortLabel: 'SECURITY & BACKUP',
    kanji: '盾',
    x: 74,
    y: 62,
    size: 'md',
    description: 'Protecting corporate workstations with consistent patching, antivirus hygiene, and data backups.',
    years: 'Policy Compliance',
    tools: ['Antivirus Updates', 'Patch Management', 'Data Backups', 'IT Security Policy', 'Asset Hygiene', 'Incident Logs'],
    connectedTo: ['ad-itsm', 'networking', 'strengths'],
  },
  {
    id: 'web-dev',
    label: 'Web & Dev Tools',
    shortLabel: 'WEB & DEV TOOLS',
    kanji: '美',
    x: 38,
    y: 74,
    size: 'md',
    description: 'Building clean front-end web experiences and collaborating with modern developer workflows.',
    years: 'Hands-On Builds',
    tools: ['C Language', 'HTML & CSS', 'JavaScript', 'Git & GitHub', 'Firebase', 'VS Code'],
    connectedTo: ['os-support', 'iot', 'strengths'],
  },
  {
    id: 'strengths',
    label: 'IT Management & Tools',
    shortLabel: 'SYSTEM MANAGEMENT',
    kanji: '道',
    x: 69,
    y: 79,
    size: 'sm',
    description: 'Combining office productivity tools with data-driven troubleshooting and clear team communication.',
    years: 'IELTS 6.0 · 3 Langs',
    tools: ['MS Office 365', 'Microsoft Office', 'System Mgmt', 'IoT Innovation', 'Data Decisions', 'Teamwork'],
    connectedTo: ['ad-itsm', 'iot', 'security'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-hydroponics',
    title: 'Smart Hydroponics Monitoring',
    category: 'IOT · HARDWARE & FIRMWARE',
    year: 'FEB 2025',
    tagline: 'Real-time IoT agriculture monitoring with automated pumps and fans.',
    description:
      'Developed an IoT-based hydroponics monitoring system using ESP8266 and Arduino Uno, integrating DHT11, pH, and water level sensors to optimize plant growth and resource efficiency. Programmed automated actuator control via Blynk IoT and MQTT for secure mobile monitoring.',
    image: './images/education-meadow.jpg',
    highlights: [
      'Integrated DHT11, pH & water level sensors',
      'Automated pump motors & cooling fan via relays',
      'Real-time mobile telemetry over Blynk & MQTT',
      'Managed timelines & sensor calibration end-to-end',
    ],
    stack: ['ESP8266', 'Arduino Uno', 'Blynk IoT', 'MQTT', 'DHT11', 'pH Sensor'],
    liveUrl: '#contact',
    repoUrl: '#contact',
    metrics: 'Feb 2025 · IoT Build',
  },
  {
    id: 'kitchen-automation',
    title: 'IoT Kitchen Automation',
    category: 'IOT · SMART AUTOMATION',
    year: 'SEP 2024',
    tagline: 'Remote appliance control system delivered 10% ahead of schedule.',
    description:
      'Designed a smart kitchen automation platform for remote control of appliances (oven, blender, lights) using ESP8266 and Blynk IoT. Oversaw hardware-software integration for live telemetry display via MQTT while coordinating team milestones.',
    image: './images/finale-twilight.jpg',
    highlights: [
      'Delivered project 10% ahead of schedule',
      'Remote oven, blender & lighting control',
      'Live MQTT sensor data dashboard integration',
      'Temperature, motion sensors & relay switching',
    ],
    stack: ['ESP8266', 'Blynk IoT', 'MQTT', 'Temp Sensors', 'Motion Sensors', 'Relays'],
    liveUrl: '#contact',
    repoUrl: '#contact',
    metrics: '10% Ahead of Schedule',
  },
  {
    id: 'crop-hub',
    title: 'Crop Hub Website',
    category: 'WEB · FRONT-END',
    year: 'OCT 2023',
    tagline: 'Responsive wholesale marketplace helping farmers sell yields directly.',
    description:
      'Designed and developed a clean, responsive web platform using HTML, CSS, and JavaScript enabling agricultural producers to sell crops directly at wholesale prices—addressing the challenge of low dealer rates offered to farmers.',
    image: './images/musubi-sky.jpg',
    highlights: [
      'Responsive mobile-first HTML & CSS layout',
      'Interactive wholesale listing & browsing flows',
      'Built to tackle unfair low dealer pricing',
      'Clean producer-to-buyer direct workflow',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'VS Code'],
    liveUrl: '#contact',
    repoUrl: '#contact',
    metrics: 'Oct 2023 · Web App',
  },
  {
    id: 'self-defense-system',
    title: 'Self-Defense Safety System',
    category: 'EMBEDDED · SAFETY HARDWARE',
    year: 'FEB 2023',
    tagline: 'Compact GPS & pulse-sensor emergency alert circuit in C.',
    description:
      'Engineered an embedded safety circuit pairing an LDR, Arduino Uno, GPS Neo-6M module, LCD 1602 display, and heartbeat pulse sensor programmed in C to send fast location alerts toward the nearest police station—designed for discreet wearable integration.',
    image: './images/yugure-hills.jpg',
    highlights: [
      'GPS Neo-6M real-time location alert routing',
      'Heartbeat pulse sensor for vital monitoring',
      'Optimized C firmware for faster computation',
      'Compact concept for discreet wearable ornaments',
    ],
    stack: ['C Language', 'Arduino Uno', 'GPS Neo-6M', 'Pulse Sensor', 'LDR', 'LCD 1602'],
    liveUrl: '#contact',
    repoUrl: '#contact',
    metrics: 'Feb 2023 · Firmware',
  },
  {
    id: 'internships-showcase',
    title: 'DS, ML & Drone Internships',
    category: 'INTERNSHIPS · APPLIED TECH',
    year: '2023 — 2024',
    tagline: 'Multi-domain training across Data Science, ML & Drone Technology.',
    description:
      'Completed focused technical internships between Jan 2023 and May 2024 covering Data Science workflows, Machine Learning modeling, and hands-on Drone Technology fundamentals—broadening problem-solving across both software and hardware.',
    image: './images/skills-constellation.jpg',
    highlights: [
      'Data Science & ML modeling foundations',
      'Hands-on Drone Technology exposure',
      'Jan 2023 – May 2024 training period',
      'Data-driven decision-making focus',
    ],
    stack: ['Data Science', 'Machine Learning', 'Drone Tech', 'Python Basics'],
    liveUrl: '#contact',
    repoUrl: '#contact',
    metrics: 'Jan 2023 – May 2024',
  },
  {
    id: 'workshops-expos',
    title: 'PCB, VLSI & Project Expos',
    category: 'WORKSHOPS · IETE EVENTS',
    year: '2021 — 2024',
    tagline: 'Technical workshops, Epistemicon, and inter-college project showcases.',
    description:
      'Actively expanded electronics craft through workshops in PCB Design, VLSI Research, Machine Learning, and CCAWS (Sep 2021 – Aug 2023). Presented builds at ALIET and VRSEC Project Expos, Epistemicon, and IETE Student Forum events.',
    image: './images/city-sunset.jpg',
    highlights: [
      'Workshops: PCB Design, VLSI, ML & CCAWS',
      'Project Expos at ALIET & VRSEC campuses',
      'IETE Student Forum & Epistemicon events',
      'IETE Membership · CNo: 0869955',
    ],
    stack: ['PCB Design', 'VLSI Research', 'IETE Forum', 'Project Expos'],
    liveUrl: '#contact',
    repoUrl: '#contact',
    metrics: 'IETE · CNo: 0869955',
  },
];
