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
    intro: "Six systems from the inside: the problem, the process and the technical decisions. Names are omitted for confidentiality.",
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
              "Develop and maintain accounting entries sent to SAP: card and cash sales, taxes, commissions, adjustments and reversals.",
              "Investigate differences between settlements, deposits and sales, and fix accounting rules and validations.",
              "Built the bulk upload of the merchant catalog with all-or-nothing validation.",
              "Take each request from user analysis to release, and prepare the technical evidence for SOC audits.",
            ],
          },
          {
            title: "Other systems",
            items: [
              "Built single and global e-invoicing interfaces for several countries, for an international airline.",
              "Take part in migrating payment modules from Java to NestJS microservices while staying compatible with the live system.",
            ],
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
              "Was responsible for the frontend: programming, architecture and technical support.",
              "Built the frontend for requesting and approving access to the national laboratory system.",
            ],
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
              "Built and maintained interfaces for the national laboratory information system and supported its users nationwide.",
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
              "Created the department’s sample traceability system, from process analysis to rollout and training.",
              "During the COVID-19 emergency I led the data entry team and supervised the laboratory’s pre-analysis groups.",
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
      { title: "AWS serverless", items: ["Lambda", "API Gateway", "Cognito", "S3", "CloudFront", "EventBridge", "Serverless Framework"] },
      { title: "Delivery and security", items: ["Docker", "Jenkins", "GitHub Actions", "Git", "Active Directory", "ISO/IEC 27001", "Scrum"] },
    ],
  },
  education: {
    title: "Education",
    studies: [
      { period: "Degree in process", title: "University studies completed", place: "Universidad Tecnológica Baden Powell (UTBP), Mexico" },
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
