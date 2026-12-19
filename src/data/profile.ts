export const profile = {
  name: "Vivek Kumar Yadav",
  role: "Full Stack Developer",
  email: "vivekkumar024y@gmail.com",
  phone: "7350454114",
  phoneHref: "tel:+917350454114",
  location: "Lucknow, UP",
  github: "https://github.com/V2K4Y",
  linkedin: "https://linkedin.com/in/vivekkumar024/",
  summary:
    "Full Stack Software Engineer with 3+ years of experience building scalable web applications and backend services using React.js, Next.js, Node.js, TypeScript, Python, REST APIs, and relational databases. Experienced in performance optimization, asynchronous processing, microservices, secure data workflows, and maintainable production systems.",
  deck: "Scalable web applications and backend services — React.js, Next.js, Node.js, TypeScript, Python, REST APIs, and relational databases.",
} as const;

export const navItems = [
  { id: "about", label: "About", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "work", label: "Work", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "education", label: "Education", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
] as const;

export const sectionIds = navItems.map((item) => item.id);

export const pillars = [
  {
    title: "Interfaces",
    copy: "React.js and Next.js applications, shaped with server-side rendering, code splitting, lazy loading, and reusable components.",
  },
  {
    title: "Services",
    copy: "Node.js backends, REST APIs, asynchronous processing, and microservices, including secure, resumable data workflows.",
  },
  {
    title: "Delivery",
    copy: "Relational databases, AWS infrastructure, and CI/CD pipelines that build, test, and deploy production systems.",
  },
] as const;

export type Role = {
  company: string;
  title: string;
  location: string;
  start: string;
  startIso: string;
  end: string;
  endIso?: string;
  current?: boolean;
  metric?: { value: string; label: string };
  points: readonly string[];
};

export const roles: readonly Role[] = [
  {
    company: "Infobay.ai",
    title: "Application Developer",
    location: "Lucknow, UP",
    start: "Jan 2026",
    startIso: "2026-01",
    end: "Present",
    current: true,
    metric: { value: "30%", label: "Page-load performance" },
    points: [
      "Built and optimized scalable React.js and Next.js applications, improving page-load performance by 30% via server-side rendering, code splitting, lazy loading, and reusable component architecture.",
      "Architected a secure, asynchronous export service utilizing chunked transfers, parallel workers, resumable jobs, and client-scoped authorization for non-blocking delivery of terabyte-scale media and structured datasets.",
      "Delivered end-to-end full-stack features and REST API optimizations that accelerated delivery, while provisioning AWS cloud infrastructure and automating build, test, and deployment workflows via CI/CD pipelines.",
    ],
  },
  {
    company: "Egisedge Technologies Pvt. Ltd.",
    title: "Software Developer",
    location: "Gurugram, Haryana",
    start: "Jan 2025",
    startIso: "2025-01",
    end: "Dec 2025",
    endIso: "2025-12",
    metric: { value: "40%", label: "Report load time" },
    points: [
      "Engineered a React.js vendor management portal enabling seamless profile, invoice, and transaction management, streamlining vendor self-service workflows.",
      "Optimized internal dashboards and REST API integrations, reducing report load times by 40% while enhancing data accuracy and usability.",
      "Developed and maintained Django backend services, building REST APIs, handling database operations, and implementing business logic.",
    ],
  },
  {
    company: "Avataar Skincare Technologies",
    title: "Full Stack Developer",
    location: "Okhla, New Delhi",
    start: "Oct 2023",
    startIso: "2023-10",
    end: "Nov 2024",
    endIso: "2024-11",
    metric: { value: "25%", label: "Scheduling efficiency" },
    points: [
      "Developed customer-facing portals and internal dashboards using Node.js, Express.js, Nest.js, REST APIs, and MySQL, improving data-processing speed.",
      "Built a real-time client and therapist monitoring dashboard to support customer booking management.",
      "Implemented booking-slot logic based on therapist expertise, machine availability, and client preferences, increasing scheduling efficiency by 25%.",
      "Hosted and maintained web applications on AWS and maintained CI/CD pipelines.",
    ],
  },
  {
    company: "Vidya Mantra EduSystems Pvt. Ltd.",
    title: "Front-End Developer",
    location: "NSEZ, Noida",
    start: "Aug 2022",
    startIso: "2022-08",
    end: "Sep 2022",
    endIso: "2022-09",
    points: [
      "Developed responsive web applications using JavaScript, HTML5, CSS3, Vue.js, and Tailwind CSS.",
      "Optimized interfaces for consistent, accessible, cross-browser experiences.",
    ],
  },
];

export const project = {
  name: "Payment Wallet Service",
  href: "https://github.com/V2K4Y/Paytm-project",
  repo: "V2K4Y/Paytm-project",
  start: "Apr 2023",
  startIso: "2023-04",
  end: "Present",
  stack: ["Next.js", "Node.js", "Express.js", "Prisma", "PostgreSQL", "Turborepo"],
  points: [
    "Wallet funding (on-ramping), withdrawals (off-ramping), peer-to-peer transfers, bank-service integration, registration and token-based auth with NextAuth.",
    "PostgreSQL transactions, balance checks, and database locking to prevent conflicting transfers.",
  ],
} as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
  },
  {
    label: "Backend and APIs",
    items: ["Node.js", "Express.js", "REST APIs", "Microservices", "Async Processing"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "DevOps and Delivery",
    items: ["AWS hosting", "Docker", "CI/CD", "GitHub Actions", "Linux", "Nginx"],
  },
  {
    label: "Tools and Engineering",
    items: ["System Design", "Distributed Systems", "Background Jobs", "API Security", "Git", "Postman", "Agile"],
  },
] as const;

export const education = [
  {
    school: "Ajay Kumar Garg Engineering College",
    credential: "B.Tech in Computer Science Engineering",
    place: "Ghaziabad, UP",
    start: "2018",
    end: "2022",
  },
  {
    school: "KV Southern Command",
    credential: "Intermediate, CBSE",
    place: "",
    start: "2016",
    end: "2017",
  },
] as const;
