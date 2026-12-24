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

export interface Tool {
  name: string;
  areas?: string[];
}

export interface Job {
  company: string;
  role: string;
  dates: string;
  from: string;
  to?: string;
  tools?: Tool[];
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

export type CiState = "passed" | "running" | "failed";

export interface PullRequest {
  repository: string;
  number: number;
  title: string;
  state: CiState;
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
      tools: "PostgreSQL, Python, Apache Airflow",
    },
    {
      id: "cloud",
      name: "Cloud",
      summary:
        "Event-driven services on AWS, delivery pipelines and production monitoring.",
      tools: "AWS (SQS, SNS, Lambda, S3), Docker, Azure DevOps, Datadog",
    },
  ] satisfies Area[],
  languages: { label: "Languages:", names: "TypeScript, Python, Java" },
};

export const experience = {
  jobs: [
    {
      company: "Medprev",
      role: "Software Engineer",
      dates: "Sep 2023 – Present",
      from: "2023-09",
      place: "Curitiba - PR - Remote",
      summary:
        "Healthcare marketplace where patients book and pay for appointments and exams. I build features end to end, with NestJS and PostgreSQL on the back end and Vue.js and React on the front end.",
      highlights: [
        "Built the serverless pipeline on AWS (SNS, SQS and Lambda) that sends events from the booking site to Meta's Conversions API, improving ad attribution for paid campaigns.",
        "Refactored the financial module end to end, giving internal teams clearer data and unblocking new billing and reporting features.",
        "Delivered customer-facing features across the patient booking journey, from coupons to partner pre-registration.",
        "Moved legacy Vue.js components in the admin app to the shared design system, removing duplicated code.",
        "Maintain Python ETL pipelines orchestrated with Apache Airflow.",
        "Run the team's daily production health check with Datadog and AWS, and triage incidents.",
      ],
      tools: [
        { name: "TypeScript", areas: ["interface", "api"] },
        { name: "React", areas: ["interface"] },
        { name: "Vue.js", areas: ["interface"] },
        { name: "Node.js", areas: ["api"] },
        { name: "NestJS", areas: ["api"] },
        { name: "Redis", areas: ["api"] },
        { name: "Jest", areas: ["api"] },
        { name: "PostgreSQL", areas: ["data"] },
        { name: "Python", areas: ["data"] },
        { name: "Airflow", areas: ["data"] },
        { name: "AWS", areas: ["cloud"] },
        { name: "Docker", areas: ["cloud"] },
        { name: "Azure DevOps", areas: ["cloud"] },
        { name: "Datadog", areas: ["cloud"] },
      ],
    },
    {
      company: "Revelo (Contractor)",
      role: "LLM Evaluation and AI Code Review",
      dates: "Nov 2025 – Present",
      from: "2025-11",
      place: "Miami - FL - Remote",
      summary: "I check whether code written by AI models is correct and safe, and explain why.",
      highlights: [
        "Review AI-generated code and technical assessments for correctness, and write the justification for each verdict.",
        "Audit security findings against the source code, checking reachability, impact and exploitability.",
        "Refactor AI-generated web applications until they meet the design spec, with unit tests for each requirement.",
      ],
      tools: [
        { name: "TypeScript", areas: ["interface", "api"] },
        { name: "Unit testing", areas: ["interface", "api"] },
        { name: "Docker", areas: ["cloud"] },
        { name: "LLM evaluation" },
        { name: "Code review" },
        { name: "Security auditing" },
      ],
    },
    {
      company: "VR Software",
      role: "Full Stack Developer",
      dates: "Feb 2023 – Aug 2023",
      from: "2023-02",
      to: "2023-08",
      place: "Limeira - SP - Remote",
      summary: "Management software for supermarket chains across Brazil.",
      highlights: [
        "Built the front end of a new management platform in Angular 15, on a microservices architecture.",
        "Rewrote queries and search logic in the NestJS product-management service, cutting response times on its high-traffic endpoints.",
        "Raised automated test coverage by about 40% on a critical path of that service.",
      ],
      tools: [
        { name: "TypeScript", areas: ["interface", "api"] },
        { name: "Angular", areas: ["interface"] },
        { name: "Node.js", areas: ["api"] },
        { name: "NestJS", areas: ["api"] },
        { name: "Microservices", areas: ["api"] },
        { name: "Unit testing", areas: ["api"] },
        { name: "Docker", areas: ["cloud"] },
        { name: "CI/CD", areas: ["cloud"] },
      ],
    },
    {
      company: "Tivic",
      role: "Software Developer",
      dates: "Oct 2021 – Feb 2023",
      from: "2021-10",
      to: "2023-02",
      place: "Vitória da Conquista - BA - Hybrid",
      summary:
        "Urban mobility platform used daily by operators in five Brazilian states. Promoted from junior to mid-level after 9 months.",
      highlights: [
        "Refactored Java back-end code and SQL queries, improving route-execution performance by 20–25%.",
        "Prepared the back end for the migration to Spring Boot, reducing technical debt.",
        "Modernized Angular 8 components ahead of the upgrade to Angular 12.",
        "Reviewed code for the team in a Scrum environment.",
      ],
      tools: [
        { name: "TypeScript", areas: ["interface"] },
        { name: "Angular", areas: ["interface"] },
        { name: "Java", areas: ["api"] },
        { name: "Design patterns", areas: ["api"] },
        { name: "SQL", areas: ["data"] },
        { name: "Docker", areas: ["cloud"] },
        { name: "Code review" },
      ],
    },
  ] satisfies Job[],
  background: [
    {
      title: "Internships, 2021",
      lines: [
        "Prefeitura de Vitória da Conquista: added features to the city's internal HR system and helped build a Node.js bot that automated pandemic data entry.",
        "Mind House: built a Node.js API that sends transactional emails to customers of a delivery app.",
      ],
    },
    { title: "Education", lines: ["Bachelor's degree in Computer Engineering, FAINOR, 2022."] },
    { title: "Spoken languages", lines: ["Portuguese (native) and English (B2, upper intermediate)."] },
  ],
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

export const pullRequestDemo = {
  hint: "Try it: press a pull request to change its CI state, and watch the dot in the bar.",
  note: "Simplified version with sample data.",
  pullRequests: [
    { repository: "web-app", number: 128, title: "add sign in with GitHub", state: "running" },
    { repository: "api", number: 342, title: "prevent duplicate charges on retry", state: "passed" },
    { repository: "web-app", number: 131, title: "show weekly usage chart", state: "passed" },
    { repository: "design-system", number: 57, title: "migrate to CSS variables", state: "passed" },
  ] satisfies PullRequest[],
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
  availability: "I can overlap with US and European working hours.",
};

export const notFound = {
  message: "This page doesn't exist.",
  link: "Back to the home page",
};
