import { projectsEn } from "./projects.en";
import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Carlos Olivera Mispireta | Senior Full Stack Developer in Lima",
    description:
      "Systems analyst and full stack developer with 6+ years building software for airlines and public health. React, Next.js, Python, NestJS and AWS.",
  },
  nav: {
    label: "Main",
    skip: "Skip to content",
    menu: "Open menu",
    close: "Close menu",
    home: "Back to start",
    links: [
      { href: "#proyectos", label: "Projects" },
      { href: "#experiencia", label: "Experience" },
      { href: "#aporte", label: "What I bring" },
      { href: "#formacion", label: "Education" },
      { href: "#contacto", label: "Contact" },
    ],
    theme: "Switch between light and dark theme",
    otherLang: { href: "/", label: "ES", aria: "Ver este sitio en español", hrefLang: "es" },
  },
  hero: {
    role: "Systems Analyst and Senior Full Stack Developer",
    headline: "Software for operations that can’t stop.",
    intro:
      "I’m Carlos Olivera Mispireta. For more than 6 years I’ve built web applications for airlines and public health: I learn the process from the people who run it, design the solution, build it and support it in production.",
    cv: "Download CV",
    cvNote: "PDF in Spanish",
    contact: "Let’s talk",
    photoAlt: "Illustrated portrait of Carlos Olivera Mispireta, bearded, in a navy T-shirt and a gold chain",
  },
  facts: [
    { label: "Experience", value: "6+ years in development" },
    { label: "Industries", value: "Airlines and public health" },
    { label: "Location", value: "Lima, Peru (UTC−5)" },
    { label: "Languages", value: "Spanish, technical English" },
  ],
  projects: {
    title: "Projects",
    intro: "Some of the projects I’ve built, among others. For each one: the problem, the process and the technical decisions. Names are omitted for confidentiality.",
    problemLabel: "The problem",
    roleLabel: "My role",
    processLabel: "How it works",
    technicalLabel: "Under the hood",
    stackLabel: "Technologies",
    items: projectsEn,
  },
  experience: {
    title: "Experience",
    intro: "I started in support, moved into public health during the pandemic and now work on airline systems.",
    jobs: [
      {
        period: "Oct 2024 – Present",
        role: "Systems Analyst (Senior Full Stack)",
        company: "Miami Technology Group (Miatech) / Air France Processing Center S.A.C.",
        groups: [
          {
            title: "Payments and accounting for an international airline",
            items: [
              "I analyze, develop and maintain the process that takes card and cash sales all the way to SAP: loading processor files, reconciling them with bank deposits and tickets, generating accounting entries, validating and sending them. It covers taxes, commissions, debits, adjustments and reversals.",
              "I investigate differences between settlements, deposits and sales, fix accounting rules, and handle chargebacks, refunds and unidentified items. I also built the bulk upload of the merchant catalog and the commission and settlement reports.",
              "I take requests and incidents from user analysis through testing and release, and prepare the technical evidence for SOC audits.",
            ],
            stack: "DB2 for i (stored procedures and SQL functions), Java, ExtJS, Python",
          },
          {
            title: "International e-invoicing for an airline",
            items: [
              "I built single and global invoicing interfaces for several countries: sign-up, access, stamping and invoice download. I worked on email verification by code, roles, sign-out on inactivity and ZIP download, and optimized the tables behind the stamping process.",
            ],
            stack: "Next.js, TypeScript, AWS Cognito",
          },
          {
            title: "Ticket pricing tool for fare auditing",
            items: [
              "I designed and built the desktop application auditors use to check a ticket’s fares and rules. It reads the ticket components from AS/400, queries the reservation system over SOAP and shows results live over WebSocket. It includes an updater with integrity checks and more than 200 automated tests.",
            ],
            stack: "React, FastAPI, Tauri, DB2",
          },
          {
            title: "Human resources platform",
            items: [
              "Main contributor to the internal system for attendance, shifts and requests. Each request goes through the manager and then HR, with real-time notifications and an audit log. New hires and departures are synchronized between AS/400 and Active Directory. I also fixed DAST security findings.",
            ],
            stack: "Next.js, Flask, DB2, Socket.IO, Docker",
          },
          {
            title: "Modernizing an airline’s payment system",
            items: [
              "I take part in migrating modules from Java to NestJS microservices while staying compatible with the live system. A gateway receives requests from the web and sends them over NATS to the microservices, which run the DB2 procedures.",
            ],
            stack: "NestJS, NATS, DB2",
          },
        ],
      },
      {
        period: "Mar 2024 – Dec 2025",
        role: "Senior Frontend Developer, responsible for the frontend",
        company: "National Institute of Health (Peru), Information Technology Office",
        groups: [
          {
            items: [
              "Was responsible for frontend development, along with architecture and technical support work.",
              "Built the module for requesting access to the national laboratory system: a four-step sign-up with facility search, email verification by code, selection of diseases and tests, and a PDF authorization.",
              "Built the dashboard where administrators approve or reject requests, check the history and review yearly indicators and a map.",
              "Prepared a prototype to renew the system’s interface, with a public portal, sign-in and a sample dashboard.",
            ],
            stack: "Next.js, React, TypeScript, Tailwind CSS, Highcharts, Leaflet",
          },
        ],
      },
      {
        period: "May 2023 – Mar 2024",
        role: "Senior Frontend Developer",
        company: "National Institute of Health (Peru), Laboratory Management",
        groups: [
          {
            items: [
              "Built and maintained interfaces for the national laboratory information system.",
              "Supported its users nationwide, which gave me first-hand knowledge of their day-to-day problems.",
              "Worked with the backend team to integrate features, propose improvements and develop new projects.",
            ],
          },
        ],
      },
      {
        period: "May 2020 – May 2023",
        role: "Full Stack Developer",
        company: "National Institute of Health (Peru), Sample Reception",
        groups: [
          {
            items: [
              "Created the department’s sample traceability system: process analysis, architecture, development, security, rollout and training.",
              "The system covers a sample’s full journey: reception, data entry, delivery to the destination laboratory, and rejections with their reason.",
              "Handled its support, maintenance and improvement, in direct contact with the staff who used it.",
              "During the COVID-19 emergency I led the data entry team through the pandemic waves and supervised the laboratory’s pre-analysis groups.",
              "Coordinated and reported on the pre-analysis workflow to keep operations in order.",
            ],
          },
        ],
      },
    ],
  },
  value: {
    title: "What I bring",
    intro: "What I can take on from the first project.",
    items: [
      {
        title: "Interfaces people understand",
        text: "Dashboards, step-by-step forms and approval flows in React and Next.js, designed with the people who use them daily.",
      },
      {
        title: "Backend and integrations",
        text: "Python and Node.js APIs connected to what already exists: AS/400, Active Directory, SAP or SOAP services.",
      },
      {
        title: "Modernization that keeps things running",
        text: "Moving legacy systems to current architectures module by module, with compatibility in mind.",
      },
      {
        title: "Cloud and artificial intelligence",
        text: "Serverless applications on AWS, and AI with clear limits: every figure that matters comes from verifiable rules.",
      },
      {
        title: "Payments and accounting",
        text: "Reconciliation, settlements, chargebacks and e-invoicing. I speak the finance team’s language.",
      },
      {
        title: "End-to-end ownership",
        text: "I take on the whole frontend, from architecture to support, and stay organized under pressure, as I did during the health emergency.",
      },
    ],
  },
  stack: {
    title: "Technologies",
    groups: [
      { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "ExtJS", "MUI", "Tailwind CSS"] },
      { title: "Backend", items: ["Python", "Flask", "FastAPI", "Java", "Node.js", "NestJS", "Express", "REST", "SOAP", "WebSocket"] },
      { title: "Data", items: ["DB2 for i (AS/400)", "Stored procedures", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "DynamoDB"] },
      { title: "AWS Cloud & Serverless", items: ["Lambda", "API Gateway", "Cognito", "S3", "CloudFront", "EventBridge", "Serverless Framework"] },
      { title: "Delivery and security", items: ["Docker", "Jenkins", "GitHub Actions", "Git", "Active Directory", "ISO/IEC 27001", "Scrum"] },
    ],
  },
  education: {
    title: "Education",
    studies: [
      { period: "Degree in process", title: "Computer and Administrative Systems, studies completed", place: "Universidad Tecnológica Baden Powell (UTBP), Mexico" },
      {
        period: "2023 – 2024",
        title: "Full Stack Web Developer, 800 hours",
        place: "Henry",
        link: { href: "https://www.youtube.com/watch?v=L0moE2LJ9AA", label: "Watch the final project on YouTube" },
      },
      { period: "2019 – 2021", title: "Computing and Informatics, technical degree", place: "Instituto de Educación Superior José Carlos Mariátegui" },
    ],
    certTitle: "Certifications and courses",
    certs: [
      { year: "2025", title: "ISO/IEC 27001:2022 standard interpretation", place: "XT Consulting" },
      { year: "2024", title: "Scrum Foundation Professional Certificate", place: "CertiProf" },
      { year: "2024", title: "Web Programming specialization", place: "Netzun" },
      { year: "2023", title: "Full Stack Web Development, Frontend specialization, 240 hours", place: "I.E.S.P. Eric Berne" },
    ],
  },
  contact: {
    title: "Let’s talk",
    intro: "Tell me what your team needs. Write it here and send it by WhatsApp or email, whichever you prefer.",
    direct: "Or reach me directly",
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      reason: "Reason",
      reasons: ["Job opportunity", "Project or consulting", "Other"],
      message: "Message",
      optional: "optional",
      whatsapp: "Send by WhatsApp",
      mail: "Send by email",
      hint: "Your app will open with the message ready. This page doesn’t store your data.",
      errors: {
        name: "Enter your name.",
        email: "Enter a valid email, like name@company.com.",
        message: "Enter a message.",
      },
      subject: "Contact from your portfolio",
      greeting: "Hi Carlos, I’m writing from your portfolio.",
    },
  },
  footer: { text: "Designed and built by Carlos Olivera Mispireta in Lima, Peru.", top: "Back to top" },
  notFound: { title: "This page doesn’t exist", text: "The link may have changed.", back: "Go to the home page" },
};
