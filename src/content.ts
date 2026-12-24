export interface Link {
  label: string;
  href: string;
}

export interface Section {
  id: string;
  title: string;
}

export interface Area {
  id: string;
  name: string;
  summary: string;
  tools: string;
}

export interface Job {
  company: string;
  role: string;
  dates: string;
  place?: string;
  summary: string;
  highlights?: string[];
}

export interface Project {
  name: string;
  summary: string;
  motivation: string;
  link: Link;
}

const email = "mailto:abnerrocha00@gmail.com";
const linkedin = "https://www.linkedin.com/in/abner-bittencourt/";

export const sections = {
  about: { id: "about", title: "About" },
  experience: { id: "experience", title: "Experience" },
  openSource: { id: "open-source", title: "Open source" },
  contact: { id: "contact", title: "Contact" },
} satisfies Record<string, Section>;

export const opening = {
  name: "Abner Bittencourt Rocha",
  statement:
    "Full stack software engineer. I build web platforms end to end, from the data model to the interface, and look after them in production.",
  location: "Brazil (UTC−3), working remotely.",
  links: [
    { label: "Email", href: email },
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: "https://github.com/AbnerBittencourt" },
    { label: "Résumé (PDF)", href: "/abner-bittencourt-rocha-resume.pdf" },
  ] satisfies Link[],
};

export const areas = {
  heading: "What I work on",
  items: [
    {
      id: "interface",
      name: "Interface",
      summary: "The screens customers and internal teams use every day.",
      tools: "Vue.js, React",
    },
    {
      id: "api",
      name: "API",
      summary:
        "Services that keep working when something around them fails: payments, third-party integrations, webhooks and background jobs.",
      tools: "Node.js, NestJS, Redis, microservices, event-driven architecture, observability, Jest",
    },
    {
      id: "data",
      name: "Data",
      summary: "Data models, queries that stay fast, and ETL pipelines in Python.",
      tools: "PostgreSQL, Python",
    },
    {
      id: "cloud",
      name: "Cloud",
      summary:
        "Event-driven services on AWS, delivery pipelines and production monitoring.",
      tools: "AWS (SQS, SNS, Lambda, S3), Docker, Azure DevOps, Datadog",
    },
  ] satisfies Area[],
  languages: "Languages: TypeScript, Python, Java, SQL",
};

export const experience = {
  jobs: [
    {
      company: "Medprev",
      role: "Software Engineer",
      dates: "Sep 2023 – Present",
      place: "Curitiba - PR - Remote",
      summary:
        "Healthcare marketplace where patients book and pay for appointments and exams. I build features end to end, with NestJS and PostgreSQL on the back end and Vue.js on the front end.",
      highlights: [
        "Built the serverless pipeline on AWS (SNS, SQS and Lambda) that sends events from the booking site to Meta's Conversions API, improving ad attribution for paid campaigns.",
        "Refactored the financial module end to end, giving internal teams clearer data and unblocking new billing and reporting features.",
        "Moved legacy Vue.js components in the admin app to the shared design system, removing duplicated code.",
        "Run the team's daily production health check with Datadog and AWS, and triage incidents.",
      ],
    },
    {
      company: "Revelo (Contractor)",
      role: "LLM Evaluation and AI Code Review",
      dates: "Nov 2025 – Present",
      place: "Miami - FL - Remote",
      summary:
        "I review AI-generated code for correctness and check security findings against the source code.",
    },
    {
      company: "VR Software",
      role: "Full Stack Developer",
      dates: "Feb 2023 – Aug 2023",
      place: "Limeira - SP - Remote",
      summary:
        "Management software for supermarket chains. I built the front end of a new platform in Angular and made search faster in a NestJS service. I also raised test coverage by about 40% on one of its critical paths.",
    },
    {
      company: "Tivic",
      role: "Software Developer",
      dates: "Oct 2021 – Feb 2023",
      place: "Vitória da Conquista - BA - Hybrid",
      summary:
        "Urban mobility platform used daily by operators in five Brazilian states. I worked on the Java back end and the Angular front end, and improved route-execution performance by 20–25%. Promoted from junior to mid-level after 9 months.",
    },
  ] satisfies Job[],
  earlier: "Earlier: software development internships, Mar 2021 – Sep 2021.",
  education: "Education: Bachelor's degree in Computer Engineering, FAINOR, 2022.",
};

export const openSource = {
  projects: [
    {
      name: "pr-panel",
      summary:
        "A GNOME top-bar indicator for your open GitHub pull requests. One dot shows the worst CI state across all of them, and a click lists each one.",
      motivation:
        "I usually have several pull requests open across more than one repository, and I was losing time opening GitHub just to see whether CI had broken on any of them.",
      link: {
        label: "View on GitHub",
        href: "https://github.com/AbnerBittencourt/pr-panel",
      },
    },
  ] satisfies Project[],
};

export const about = {
  lead: "I'm a full stack engineer with more than five years of experience, and I have built software for healthcare, supermarkets and city transport.",
  paragraphs: [
    "I started in 2021 as an intern, writing Node.js APIs and automations, while I finished my degree in Computer Engineering. Much of my work since then has been making existing systems better: refactoring old modules, speeding up queries and replacing duplicated code with shared components.",
    "At Medprev I follow a feature from the data model to production. Most of that work is in TypeScript, with Python for data pipelines and AWS for event-driven services. When something breaks, I look for the root cause before I change the code.",
    "I use AI coding agents every day, and I review AI-generated code as a contractor. In both, I rely on types, tests and code review to keep the quality high.",
  ],
};

export const contact = {
  message: [
    "I'm open to remote roles. ",
    { label: "Email me", href: email },
    " or find me on ",
    { label: "LinkedIn", href: linkedin },
    ".",
  ] satisfies (string | Link)[],
};

export const notFound = {
  message: "This page doesn't exist.",
  link: "Back to the home page",
};
