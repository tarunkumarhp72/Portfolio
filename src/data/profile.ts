export const profile = {
  name: "Tarun Kumar",
  firstName: "Tarun",
  role: "Senior Software Engineer",
  company: "UnitedHealth Group",
  location: "Noida, Uttar Pradesh, India",
  timeZone: "Asia/Kolkata",
  linkedIn: "https://www.linkedin.com/in/tarun-kumar-software-engineer/",
  startYear: 2019,
  headline: "Backend systems for work that can't afford to break.",
  intro:
    "I'm a software engineer in Noida, currently building healthcare technology at UnitedHealth Group. My work sits around Java, Spring Boot, microservices, and the SQL underneath them.",
  summary:
    "Software engineer specializing in Java, microservices, and Spring Boot. I build scalable systems, work through complex technical problems, and ship secure, high-performing applications.",
  focus: ["Java", "Spring Boot", "Microservices", "SQL", "GitHub Actions"],
  sourceNote:
    "Profile content is based on Tarun Kumar's public LinkedIn profile. Client work is summarised at a level that respects confidentiality.",
} as const;

export type Role = {
  title: string;
  period: string;
  note?: string;
  tags?: readonly string[];
};

export type Company = {
  name: string;
  period: string;
  location?: string;
  summary?: string;
  roles: readonly Role[];
  stack?: readonly string[];
};

export const experience: readonly Company[] = [
  {
    name: "UnitedHealth Group",
    period: "2022 — Present",
    location: "India",
    summary:
      "Healthcare technology, including the Value Based Reimbursement team. Backend work in a domain where data integrity, access control, and predictable releases matter.",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Feb 2025 — Present",
        note: "Current role.",
      },
      {
        title: "Software Engineer",
        period: "Mar 2022 — Feb 2025",
        note: "Value Based Reimbursement team.",
      },
    ],
    stack: ["Java", "Spring Boot", "Microservices", "SQL", "GitHub Actions"],
  },
  {
    name: "Tata Consultancy Services",
    period: "2020 — 2022",
    location: "India",
    summary:
      "Assistant System Engineer on enterprise application delivery. This is where the habits around large systems, release process, and cross-team work took shape.",
    roles: [
      {
        title: "Assistant System Engineer",
        period: "Oct 2020 — Mar 2022",
      },
    ],
  },
  {
    name: "Singsys",
    period: "2019 — 2020",
    location: "Lucknow, Uttar Pradesh",
    summary:
      "Product engineering in a smaller team, starting as a Java developer and moving into a software engineering role.",
    roles: [
      {
        title: "Software Engineer",
        period: "Dec 2019 — Oct 2020",
      },
      {
        title: "Java Developer",
        period: "Jun 2019 — Nov 2019",
      },
    ],
    stack: ["Java"],
  },
];

export type WorkNote = {
  index: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  focus: readonly string[];
  caveat: string;
};

export const workNotes: readonly WorkNote[] = [
  {
    index: "01",
    title: "Value Based Reimbursement",
    context: "UnitedHealth Group",
    period: "2022 — Present",
    summary:
      "Backend engineering on a healthcare reimbursement team. The work is less about novel architecture and more about making service boundaries, data access, and releases dependable.",
    focus: ["Java", "Spring Boot", "Microservices", "SQL"],
    caveat: "Client details are under NDA.",
  },
  {
    index: "02",
    title: "Enterprise delivery",
    context: "Tata Consultancy Services",
    period: "2020 — 2022",
    summary:
      "Assistant System Engineer on enterprise application delivery. Large-organisation software: process, coordination, and the discipline of shipping inside an established system.",
    focus: ["Enterprise systems"],
    caveat: "Public role details are limited to LinkedIn.",
  },
  {
    index: "03",
    title: "Product engineering",
    context: "Singsys",
    period: "2019 — 2020",
    summary:
      "Java development across product work in Lucknow, from Java Developer to Software Engineer. The first two years of learning how software behaves once real people use it.",
    focus: ["Java"],
    caveat: "Public role details are limited to LinkedIn.",
  },
];

export type ToolkitItem = {
  name: string;
  level: "Core" | "Certified" | "Working";
  note?: string;
};

export type ToolkitGroup = {
  group: string;
  caption: string;
  items: readonly ToolkitItem[];
};

export const toolkit: readonly ToolkitGroup[] = [
  {
    group: "Languages & data",
    caption: "The base layer.",
    items: [
      { name: "Java", level: "Core", note: "Java 8+" },
      { name: "SQL", level: "Core", note: "Query design" },
    ],
  },
  {
    group: "Frameworks & architecture",
    caption: "How the services are shaped.",
    items: [
      { name: "Spring Boot", level: "Core" },
      { name: "Microservices", level: "Core" },
      { name: "Spring", level: "Certified" },
      { name: "Hibernate", level: "Certified" },
    ],
  },
  {
    group: "Delivery & cloud",
    caption: "How the work gets out the door.",
    items: [
      { name: "GitHub Actions", level: "Core" },
      { name: "Microsoft Azure", level: "Certified", note: "AZ-900" },
      { name: "CI/CD", level: "Working" },
    ],
  },
];

export type Award = {
  title: string;
  organisation: string;
  date: string;
};

export const awards: readonly Award[] = [
  {
    title: "High Flyers Award",
    organisation: "Optum Global Solutions",
    date: "Aug 2022",
  },
  {
    title: "Fresco Play Miles Award",
    organisation: "Tata Consultancy Services",
    date: "Aug 2021",
  },
  {
    title: "Best Team Award",
    organisation: "Tata Consultancy Services",
    date: "Jun 2021",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
};

export const certifications: readonly Certification[] = [
  {
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "Dec 2024",
  },
  {
    title: "Salesforce Certified: AI Associate",
    issuer: "Salesforce",
    date: "Dec 2024",
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Dec 2021",
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "Sep 2021",
  },
  {
    title: "Spring Boot 2.0 Essential Training",
    issuer: "LinkedIn Learning",
    date: "Nov 2021",
  },
  {
    title: "Spring Boot 1.0 Essential Training",
    issuer: "LinkedIn Learning",
    date: "Jan 2021",
  },
  {
    title: "Java Essential Training",
    issuer: "LinkedIn Learning",
    date: "Nov 2020",
  },
  {
    title: "Spring and Hibernate",
    issuer: "B2E CODER",
    date: "Mar 2017",
  },
  {
    title: "Java SE and Java EE",
    issuer: "B2E CODER",
    date: "2017",
  },
  {
    title: "Android Application Development",
    issuer: "Cloud Education Learning",
    date: "Apr 2018",
  },
];

export type Education = {
  qualification: string;
  institution: string;
  period: string;
};

export const education: readonly Education[] = [
  {
    qualification: "MCA, Computer Science",
    institution: "Kamla Nehru Institute of Technology, Sultanpur",
    period: "2017 — 2019",
  },
  {
    qualification: "BCA, Computer Science",
    institution: "Raja Balwant Singh Management Technical Campus, Agra",
    period: "2014 — 2017",
  },
];

export const navItems = [
  { id: "profile", index: "01", label: "Profile" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "work", index: "03", label: "Work" },
  { id: "toolkit", index: "04", label: "Toolkit" },
  { id: "credentials", index: "05", label: "Credentials" },
  { id: "contact", index: "06", label: "Contact" },
] as const;

export type NavItem = (typeof navItems)[number];

export const sectionIds = navItems.map((item) => item.id);
