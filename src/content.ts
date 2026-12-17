export type Project = {
  slug: string
  title: string
  summary: string
  status: string
  href: string
  thumb: "drivers" | "agent" | "voice" | "desk" | "paper"
  to?: string
}

export const discordRepo = "https://github.com/yabokar1/DiscordAI"

export const shortlistRepo = "https://github.com/yabokar1/shortlist"

export const projects: Project[] = [
  {
    slug: "discordai",
    title: "DiscordAI",
    summary:
      "React 19, Socket.IO, and WebRTC voice. Guide, late join, a loss meter, and noise suppression.",
    status: "GitHub",
    href: discordRepo,
    thumb: "voice",
    to: "/work/discordai",
  },
  {
    slug: "job-search-desk",
    title: "Job Search Desk",
    summary: "Resume upload, ranked job tabs, and draft letters. It does not submit applications.",
    status: "GitHub",
    href: shortlistRepo,
    thumb: "desk",
    to: "/work/job-search-desk",
  },
  {
    slug: "proactive-drivers",
    title: "Proactive Drivers",
    summary:
      "G2 and G lesson booking. A LangChain agent ranks open instructor hours. Live GPS before pickup.",
    status: "Live site",
    href: "https://proactivedriversinc.com/",
    thumb: "drivers",
    to: "/work/proactive-drivers",
  },
  {
    slug: "safegpt",
    title: "SafeGPT",
    summary: "Full-stack health desk. The API anonymizes the note, then stores the summary.",
    status: "Live site",
    href: "https://brand-telephone-reverse-pentium.trycloudflare.com",
    thumb: "agent",
  },
  {
    slug: "learnedwmp",
    title: "LearnedWMP",
    summary: "Workload memory prediction. SIGMOD Companion 2025.",
    status: "Published",
    href: "https://doi.org/10.1145/3722212.3725096",
    thumb: "paper",
  },
]

export const proactiveSite = "https://proactivedriversinc.com/"

export const learnedPaper = "https://doi.org/10.1145/3722212.3725096"

export type Role = {
  org: string
  title: string
  place: string
  period: string
  points: string[]
}

export const roles: Role[] = [
  {
    org: "Proactive Drivers",
    title: "Freelance Full Stack Developer",
    place: "Toronto",
    period: "May 2026 — Present",
    points: [
      "React, Node, Prisma, and PostgreSQL for G2 and G booking, on AWS Amplify, plus a React Native instructor app.",
      "A LangChain agent ranks open hours from lesson history. A conditional update claims the slot so it cannot be double-booked.",
      "The instructor app posts GPS on the way. Students with that lesson see the last position before pickup.",
    ],
  },
  {
    org: "Mueller Co.",
    title: "Data Analyst",
    place: "Toronto",
    period: "Feb 2025 — Present",
    points: [
      "Contract role. Built C# desktop tools for real-time FFT acoustic processing.",
      "Compared 15 prototype sensors from 100 Hz to 1000 Hz.",
      "Automated client email with AWS SES and watched leak dashboards for 8 sites.",
    ],
  },
  {
    org: "Tectmind",
    title: "Full Stack Developer",
    place: "Toronto",
    period: "Sep 2024 — Feb 2025",
    points: [
      "Loaded regulatory CSV data into PostgreSQL with PostGIS for 3D maps.",
      "Built Node.js and Flask APIs and connected them to Mapbox.",
      "Shipped Vue and Angular UI. Lazy loading cut the initial bundle by 30%.",
    ],
  },
  {
    org: "DITA Research Lab, York University",
    title: "Software Engineer",
    place: "Toronto",
    period: "Jan 2023 — Apr 2024",
    points: [
      "Shipped an inference platform with Angular, Flask, Docker, and SageMaker.",
      "Built anonymization pipelines. SafeGPT is the public version of that work.",
      "Wrote Python and Node services with pytest and unittest coverage.",
    ],
  },
  {
    org: "DITA Research Lab, York University",
    title: "Machine Learning Research Intern",
    place: "Toronto",
    period: "May 2021 — Aug 2022",
    points: [
      "Extracted TPC-C query features from IBM Db2 for the work that became LearnedWMP.",
      "Cut batch query processing time by 83% with multi-threaded Python.",
      "Reached 91% prediction accuracy on unseen workloads.",
    ],
  },
  {
    org: "CIBC",
    title: "Application Developer Intern",
    place: "Toronto",
    period: "Sep 2019 — Sep 2020",
    points: [
      "Built a C# and Selenium bridge from SharePoint to ServiceNow. Ticket creation time dropped by 95%.",
      "Automated Layer7 deploys with bash and Jenkins.",
      "Wrote a Python scraper to compare banking offers.",
    ],
  },
]
