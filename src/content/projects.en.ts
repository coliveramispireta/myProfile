import type { Project } from "./types";

export const projectsEn: Project[] = [
  {
    id: "ia-documentos",
    title: "AI platform that answers from each company’s own documents",
    tagline: "Enterprise RAG: questions in plain language, answers with the source cited",
    status: "Team project",
    problem:
      "A language model doesn’t know a company’s internal documents and may make things up when it lacks an answer. RAG (retrieval-augmented generation) solves this: it first searches the company’s sources, then writes the answer using only what it found.",
    role: "I worked on the product end to end, together with the team: analyzing the need, designing the solution, choosing the technologies and defining the flows, from document upload to the final answer. On the platform itself I worked on the web portals, agent and workflow editing, the APIs behind them, and access security with roles, sessions and two-factor authentication.",
    process: [
      { title: "Ingestion", text: "Documents and data are loaded. Each file becomes structured text that keeps its sections and tables." },
      { title: "Chunking", text: "Content is split into self-contained passages, each linked to its source document." },
      { title: "Indexing", text: "Each passage is stored as a vector, which represents its meaning, and in a keyword index." },
      { title: "Hybrid search", text: "The question is searched both ways at once: by meaning and by exact term, which helps with codes and names." },
      { title: "Fusion and reranking", text: "Both result sets are merged into one list and reordered to bring the most relevant passages to the top." },
      { title: "Generation", text: "The model receives the question and those passages, and writes the answer from them." },
      { title: "Verification", text: "Each claim is checked against the evidence. Without enough support, the system says so instead of making it up." },
    ],
    technical: [
      { title: "Retrieval", text: "Dense search and BM25 in Qdrant, with RRF fusion (it combines rankings, not scores) and reranking afterwards." },
      { title: "Data kept separate by company", text: "The organization comes from the validated session, never from what the browser sends, and filters every query." },
      { title: "Tabular data", text: "Questions about figures are answered with validated, read-only SQL instead of asking the model to calculate." },
      { title: "Agents and workflows", text: "Agents use tools under step, cost and time limits, and sensitive actions can require approval." },
      { title: "Traceability", text: "Every answer records what was searched, which passages were used and how long each step took." },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Qdrant", "PostgreSQL", "Redis", "Docker"],
    diagram: {
      rows: [
        [{ id: "docs", label: "Documents and data" }],
        [
          { id: "idx", label: "Passages and indexes" },
          { id: "q", label: "Question" },
        ],
        [
          { id: "vec", label: "By meaning" },
          { id: "lex", label: "By keyword" },
        ],
        [{ id: "fus", label: "Fusion and reranking", key: true }],
        [{ id: "llm", label: "Language model" }],
        [{ id: "ver", label: "Verification", key: true }],
        [{ id: "res", label: "Answer with sources" }],
      ],
      edges: [["docs", "idx"], ["idx", "vec"], ["idx", "lex"], ["q", "vec"], ["q", "lex"], ["vec", "fus"], ["lex", "fus"], ["fus", "llm"], ["llm", "ver"], ["ver", "res"]],
      alt: "Documents are split and indexed. The question is searched by meaning and by keyword, results are fused and reranked, the language model writes, the evidence is verified and an answer with sources comes out.",
      caption: "Highlighted: the steps that shape answer quality the most.",
    },
  },
  {
    id: "autos",
    title: "Smart pricing for buying and selling used cars",
    tagline: "From a few photos and a conversation to a purchase decision backed by numbers",
    status: "Own project, in production",
    problem:
      "Car resellers decide within minutes whether a price is worth it, with scattered listings and costs that get left out of the profit.",
    role: "I designed and built the whole product: business rules, interface, API, AI integration and cloud infrastructure.",
    process: [
      { title: "Conversation", text: "The user describes the car and attaches photos. The assistant fills in the record and asks only for what’s missing." },
      { title: "Market", text: "It looks for similar listings and saves them as comparables, with source, date and link." },
      { title: "Calculation", text: "A rules engine adjusts the comparables, discards out-of-range prices and estimates value, profit and return." },
      { title: "Decision", text: "It gives a clear verdict: buy, negotiate, evaluate or discard." },
      { title: "Tracking", text: "Once bought, the car moves to stock with its expenses, listings and offers until it’s sold." },
      { title: "Learning", text: "The real result of each sale calibrates later estimates." },
    ],
    technical: [
      { title: "AI with limits", text: "The model talks and extracts data but doesn’t calculate. A verifier checks the numbers in its answers." },
      { title: "Independent engine", text: "Pricing logic is a pure package with no network or database: the same input always gives the same result." },
      { title: "Data", text: "DynamoDB with a single table. Every quote is immutable, so you can review why a decision was made." },
      { title: "Security", text: "Access with Cognito and JWT. Photos upload straight to private storage through temporary links." },
      { title: "Delivery", text: "A monorepo with contracts shared by web and API, tests and automated deployment per environment." },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "S3", "CloudFront", "Vitest"],
    diagram: {
      rows: [
        [{ id: "app", label: "Installable web app" }],
        [{ id: "api", label: "Serverless API" }],
        [
          { id: "ia", label: "AI assistant" },
          { id: "motor", label: "Pricing engine", key: true },
        ],
        [{ id: "db", label: "DynamoDB" }],
      ],
      edges: [["app", "api"], ["api", "ia"], ["api", "motor"], ["ia", "db"], ["motor", "db"]],
      alt: "The installable web app calls a serverless API, which uses an AI assistant and a pricing engine. Both work with DynamoDB.",
      caption: "Prices come from the rules engine, never from the AI.",
    },
  },
  {
    id: "laboratorio",
    title: "Sample traceability for laboratories",
    tagline: "Every sample accounted for, from arrival to final disposal",
    status: "Original design and modern redesign, in active development",
    problem:
      "A laboratory that receives samples from many facilities needs to know where each one is, who had it and why it was rejected. With scattered records, that answer takes time and invites mistakes.",
    role: "I designed the original solution with the department’s staff: I mapped the process, defined the stages, built it, rolled it out and trained its users. I then redesigned it on a modern architecture.",
    process: [
      { title: "Reception", text: "The sample is registered with a unique code, its origin and the requested test." },
      { title: "Transfer between sites", text: "Every dispatch and arrival is recorded, so it’s always clear who has it." },
      { title: "Evaluation and coding", text: "The sample is checked against the criteria. If a case needs several tests, linked subsamples are created." },
      { title: "Data entry", text: "Samples are assigned to the team that completes the information." },
      { title: "Handover and final disposal", text: "They are prepared for the destination laboratory and the journey is closed." },
      { title: "Rejections", text: "They can happen at any stage, always with a reason and a person responsible." },
    ],
    technical: [
      { title: "Layered redesign", text: "I moved it to a Next.js interface, a NestJS API and a relational database, each with its own responsibility." },
      { title: "Integrity and auditing", text: "Relationships are enforced by the database, and every change records who made it, the old value and the new one." },
      { title: "Real time", text: "Alerts arrive over WebSocket, only at the site they concern." },
      { title: "Analytical report", text: "Trends, anomalies and forecasts are computed in code, so results can be explained and repeated." },
      { title: "Historical migration", text: "Earlier records are loaded with prior validation, to catch errors before writing." },
      { title: "Deployment", text: "Docker containers behind Nginx, with separate development and production environments." },
    ],
    stack: ["Next.js", "React", "MUI", "NestJS", "TypeORM", "MySQL", "Socket.IO", "Firebase Auth", "Docker", "Nginx"],
    diagram: {
      rows: [
        [{ id: "web", label: "Next.js web app" }],
        [{ id: "api", label: "NestJS API" }],
        [
          { id: "aud", label: "Audit log", key: true },
          { id: "live", label: "Live alerts" },
          { id: "rep", label: "Reports" },
        ],
        [{ id: "db", label: "MySQL" }],
      ],
      edges: [["web", "api"], ["api", "aud"], ["api", "live"], ["api", "rep"], ["aud", "db"], ["live", "db"], ["rep", "db"]],
      alt: "The Next.js web app calls a NestJS API with an audit log, live alerts and reports, on top of a MySQL database.",
      caption: "The audit log follows the sample along its whole journey.",
    },
  },
  {
    id: "personas",
    title: "People, attendance and access management",
    tagline: "Clock-ins, shifts, requests and accounts in a single system",
    status: "Internal business system, in use",
    problem:
      "Clock-ins, vacations, overtime and access accounts went through different people and systems, including a long-standing corporate server that couldn’t be replaced.",
    role: "I’m the main contributor. I take part from analysis with Human Resources to deployment, across the interface, the API and the integration with existing systems.",
    process: [
      { title: "Clock-in", text: "Employees record attendance with a photo and location, based on that day’s shift." },
      { title: "Request", text: "They ask for vacations, permits, leave or overtime from their portal and attach the evidence." },
      { title: "Approval", text: "The manager signs off and Human Resources decides. Each step notifies the next in real time." },
      { title: "Onboarding", text: "Registering a person also creates their corporate account, in the right department." },
      { title: "Offboarding", text: "The account is disabled and its previous state saved, so it can be reactivated if needed." },
    ],
    technical: [
      { title: "Working with what exists", text: "A Flask API connects the modern web app to DB2 on AS/400 without altering the systems that already depend on that data." },
      { title: "Permissions from the org chart", text: "Manager status comes from the company structure: when the org chart changes, so do the permissions." },
      { title: "Operations across two systems", text: "If creating an Active Directory account fails, the system rolls it back so no partial data is left behind." },
      { title: "Decoupled real time", text: "Notifications run in a separate service. If it goes down, the request is still saved." },
      { title: "Security", text: "An audit log, and fixes for findings from dynamic analysis (DAST)." },
    ],
    stack: ["Next.js", "TypeScript", "MUI", "Python", "Flask", "DB2 for i", "Active Directory", "Socket.IO", "Docker", "Jenkins"],
    diagram: {
      rows: [
        [{ id: "portal", label: "Role-based portals" }],
        [
          { id: "api", label: "API and approvals", key: true },
          { id: "rt", label: "Live alerts" },
        ],
        [
          { id: "db", label: "DB2 on AS/400" },
          { id: "ad", label: "Active Directory" },
        ],
      ],
      edges: [["portal", "api"], ["portal", "rt"], ["api", "db"], ["api", "ad"]],
      alt: "Role-based portals use an API with approvals and a live alerts service. The API connects to DB2 on AS/400 and to Active Directory.",
      caption: "Onboarding or offboarding updates both systems.",
    },
  },
  {
    id: "tarifas",
    title: "Airfare auditing",
    tagline: "From a ticket number to its fares and rules, with no commands to type",
    status: "Business desktop application",
    problem:
      "Auditing a ticket meant gathering its data in one system, typing commands by hand in another and comparing the results. One value copied wrong changed the conclusion.",
    role: "I designed and built the application, from the business core to the installer and the update system.",
    process: [
      { title: "Ticket", text: "The auditor enters the number and the application reads its segments and fare components." },
      { title: "Queries", text: "With that data it builds the commands that used to be typed by hand." },
      { title: "Execution", text: "It queries the reservation system and shows progress live." },
      { title: "Analysis", text: "It presents fares and rules in an editor with highlighting and search, ready to compare." },
    ],
    technical: [
      { title: "Separate core", text: "Business logic knows nothing about the interface. That made it possible to renew the whole visual layer without rewriting the rules." },
      { title: "Local API", text: "A FastAPI service runs on the user’s computer, protected by a per-session token, and streams results over WebSocket." },
      { title: "Lightweight desktop", text: "Tauri uses the operating system’s browser engine, so the installer is far smaller than one that bundles a browser." },
      { title: "Safe updates", text: "Every release is verified by its SHA-256 fingerprint. If it doesn’t match, it isn’t installed." },
      { title: "Quality", text: "More than 200 automated tests and a demo mode that works without a connection to the real systems." },
    ],
    stack: ["React", "TypeScript", "Vite", "Tauri", "Python", "FastAPI", "WebSocket", "SOAP", "DB2 for i"],
    diagram: {
      rows: [
        [{ id: "app", label: "Desktop app" }],
        [{ id: "api", label: "Local API", key: true }],
        [
          { id: "db", label: "Ticket data" },
          { id: "res", label: "Fares and rules" },
        ],
      ],
      edges: [["app", "api"], ["api", "db"], ["api", "res"]],
      alt: "The desktop app uses a local API that reads ticket data and looks up fares and rules in the reservation system.",
      caption: "The local API builds the queries from the ticket.",
    },
  },
  {
    id: "nutricion",
    title: "Nutrition support with a coach and a community",
    tagline: "Daily tracking, reminders and follow-up in an installable app",
    status: "Own project, in a development environment",
    problem:
      "Changing how you eat is hard to sustain without tracking, reminders or someone by your side. And the coach needs to see the whole group’s progress without asking for it by message.",
    role: "I designed and built the web application, the cloud functions, the data model and the deployment.",
    process: [
      { title: "Sign-in", text: "Participants enter with their email or with Google." },
      { title: "Daily log", text: "They record meals, water and weight, with an optional photo." },
      { title: "Progress", text: "The app works out streaks, trends, water goal and achievements." },
      { title: "Support", text: "The coach reviews the history and sends recommendations and messages." },
      { title: "Reminders", text: "Alerts reach the phone at set times, even when the app is closed." },
    ],
    technical: [
      { title: "Serverless", text: "One Lambda function per action: each one deploys, scales and fails independently." },
      { title: "Identity", text: "Cognito joins password and Google access into one account. The user comes from the token, not from the request." },
      { title: "Scheduled alerts", text: "EventBridge triggers delivery over Web Push, and devices that no longer exist are removed automatically." },
      { title: "Metrics", text: "Streaks and achievements are computed with pure functions in the browser, at no server cost." },
      { title: "Files", text: "Photos are kept in private storage and uploaded through temporary links." },
    ],
    stack: ["Next.js", "React", "MUI", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "EventBridge", "S3", "Web Push", "Jest"],
    diagram: {
      rows: [
        [{ id: "app", label: "Installable web app" }],
        [{ id: "api", label: "Lambda functions" }],
        [
          { id: "db", label: "DynamoDB" },
          { id: "ev", label: "Reminders", key: true },
        ],
      ],
      edges: [["app", "api"], ["api", "db"], ["api", "ev"]],
      alt: "The installable web app calls Lambda functions, which store data in DynamoDB and send scheduled reminders.",
      caption: "EventBridge triggers the reminders at set times.",
    },
  },
];
