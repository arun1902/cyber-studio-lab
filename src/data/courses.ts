export type CourseAccent = "purple" | "blue" | "lime" | "violet" | "cyan";

export type CourseWeek = {
  week: number;
  title: string;
  topics: string[];
  assignment: string;
  milestone?: string;
};

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  duration: string;
  level: string;
  formats: readonly ["Online", "Offline"];
  technologies: string[];
  skills: string[];
  projects: string[];
  accent: CourseAccent;
  accentClass: string;
  glowClass: string;
  iconLabel: string;
  cover: string;
  curriculum: CourseWeek[];
};

export const courses: Course[] = [
  {
    slug: "ai-development",
    title: "AI Development & Generative AI",
    shortTitle: "AI Development",
    summary: "Build practical AI applications with LLMs, embeddings, RAG pipelines, and agent workflows.",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    formats: ["Online", "Offline"],
    technologies: ["Python", "OpenAI APIs", "LangChain", "Vector DBs", "FastAPI"],
    skills: ["Prompt engineering", "RAG systems", "AI app architecture", "Agent automation"],
    projects: ["AI Chatbot", "Document Intelligence Assistant", "AI Automation Application"],
    accent: "purple",
    accentClass: "from-sky-400/25 via-transparent to-transparent",
    glowClass: "group-hover:shadow-[0_20px_48px_rgba(56,189,248,0.2)]",
    iconLabel: "AI",
    cover: "/projects/programs/prog-ai.jpg",
    curriculum: [
      { week: 1, title: "Python foundations", topics: ["Syntax", "Data structures", "Virtual environments"], assignment: "Setup notebook + CLI utilities" },
      { week: 2, title: "Git & developer workflow", topics: ["Git basics", "Branching", "Pull requests"], assignment: "Publish a starter repo" },
      { week: 3, title: "AI fundamentals", topics: ["ML vs GenAI", "Tokens", "Model APIs"], assignment: "First API completion script" },
      { week: 4, title: "Prompt engineering", topics: ["System prompts", "Few-shot", "Evaluation"], assignment: "Prompt library for a use case" },
      { week: 5, title: "Embeddings & retrieval", topics: ["Embeddings", "Similarity search", "Chunking"], assignment: "Index a document set" },
      { week: 6, title: "RAG systems", topics: ["RAG architecture", "Context windows", "Citations"], assignment: "Q&A over your docs", milestone: "RAG prototype" },
      { week: 7, title: "AI application development", topics: ["FastAPI wrappers", "Streaming", "UI chat"], assignment: "Chat UI + backend" },
      { week: 8, title: "Tool use & function calling", topics: ["Tools", "Safety", "Error handling"], assignment: "Tool-enabled assistant" },
      { week: 9, title: "AI agents", topics: ["Agent loops", "Memory", "Planning"], assignment: "Multi-step agent task" },
      { week: 10, title: "Automation workflows", topics: ["Schedulers", "Integrations", "Observability"], assignment: "Automated content pipeline", milestone: "Agent demo" },
      { week: 11, title: "Capstone build", topics: ["Architecture", "Testing", "UX polish"], assignment: "Capstone feature complete" },
      { week: 12, title: "Portfolio & deployment", topics: ["Deploy", "Docs", "Demo narrative"], assignment: "Live demo + portfolio write-up", milestone: "Capstone shipped" },
    ],
  },
  {
    slug: "devops-engineering",
    title: "DevOps & Cloud Engineering",
    shortTitle: "DevOps Engineering",
    summary: "Ship reliably with Linux, CI/CD, containers, cloud fundamentals, and Kubernetes basics.",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    formats: ["Online", "Offline"],
    technologies: ["Linux", "Docker", "GitHub Actions", "AWS", "Kubernetes"],
    skills: ["CI/CD pipelines", "Containerization", "Cloud deployment", "Monitoring basics"],
    projects: ["Dockerized Web Application", "CI/CD Deployment Pipeline", "Cloud Deployment Project"],
    accent: "blue",
    accentClass: "from-blue/20 via-transparent to-transparent",
    glowClass: "group-hover:shadow-[0_20px_48px_rgba(14,165,233,0.18)]",
    iconLabel: "OPS",
    cover: "/projects/programs/prog-devops.jpg",
    curriculum: [
      { week: 1, title: "Linux foundations", topics: ["Shell", "Permissions", "Processes"], assignment: "Linux lab exercises" },
      { week: 2, title: "Networking & Git", topics: ["DNS", "SSH", "Git workflows"], assignment: "Secure remote access checklist" },
      { week: 3, title: "Shell scripting", topics: ["Bash", "Automation scripts", "Cron"], assignment: "Ops utility scripts" },
      { week: 4, title: "CI/CD fundamentals", topics: ["Pipelines", "Artifacts", "Environments"], assignment: "First GitHub Actions workflow" },
      { week: 5, title: "Docker essentials", topics: ["Images", "Volumes", "Networking"], assignment: "Containerize an app" },
      { week: 6, title: "Compose & registries", topics: ["Compose", "Multi-stage builds", "Registries"], assignment: "Multi-service stack", milestone: "Containerized app" },
      { week: 7, title: "Cloud fundamentals", topics: ["IAM", "VPC basics", "Storage"], assignment: "Cloud account baseline" },
      { week: 8, title: "AWS deployment", topics: ["EC2/ECS options", "Load balancers", "Secrets"], assignment: "Deploy a container to cloud" },
      { week: 9, title: "Kubernetes fundamentals", topics: ["Pods", "Services", "Deployments"], assignment: "Local cluster lab" },
      { week: 10, title: "Monitoring basics", topics: ["Logs", "Metrics", "Alerts"], assignment: "Health dashboard", milestone: "Observed deploy" },
      { week: 11, title: "End-to-end pipeline", topics: ["Build → test → deploy", "Rollback", "Docs"], assignment: "Full pipeline project" },
      { week: 12, title: "Capstone & handoff", topics: ["Runbooks", "Demo", "Portfolio"], assignment: "Production-style walkthrough", milestone: "Capstone shipped" },
    ],
  },
  {
    slug: "python-development",
    title: "Python Development",
    shortTitle: "Python Development",
    summary: "Go from Python fundamentals to production-minded APIs, databases, auth, and testing.",
    duration: "12 weeks",
    level: "Beginner",
    formats: ["Online", "Offline"],
    technologies: ["Python", "FastAPI", "SQL", "PostgreSQL", "Pytest"],
    skills: ["Backend APIs", "OOP design", "Database modeling", "Testing"],
    projects: ["REST API Backend", "Student Management System", "Database-Driven Application"],
    accent: "lime",
    accentClass: "from-lime/25 via-transparent to-transparent",
    glowClass: "group-hover:shadow-[0_20px_48px_rgba(180,241,23,0.16)]",
    iconLabel: "PY",
    cover: "/projects/programs/prog-python.jpg",
    curriculum: [
      { week: 1, title: "Python fundamentals I", topics: ["Types", "Control flow", "Functions"], assignment: "CLI mini tools" },
      { week: 2, title: "Python fundamentals II", topics: ["Files", "Exceptions", "Modules"], assignment: "Data processing script" },
      { week: 3, title: "OOP in Python", topics: ["Classes", "Inheritance", "Dataclasses"], assignment: "Domain model exercise" },
      { week: 4, title: "Git & packaging", topics: ["Git", "venv", "Project structure"], assignment: "Packaged project scaffold" },
      { week: 5, title: "HTTP & APIs", topics: ["REST", "JSON", "Clients"], assignment: "Consume a public API" },
      { week: 6, title: "Backend fundamentals", topics: ["Routing", "Validation", "Errors"], assignment: "Simple API skeleton", milestone: "API v0" },
      { week: 7, title: "FastAPI deep dive", topics: ["Dependencies", "Schemas", "Docs"], assignment: "CRUD endpoints" },
      { week: 8, title: "Databases", topics: ["SQL", "ORM basics", "Migrations"], assignment: "Persist domain data" },
      { week: 9, title: "Authentication", topics: ["JWT/session options", "Password hashing", "Guards"], assignment: "Protected routes" },
      { week: 10, title: "Testing", topics: ["Pytest", "Fixtures", "Coverage"], assignment: "Test suite for API", milestone: "Hardened API" },
      { week: 11, title: "Final backend project", topics: ["Features", "Refactor", "Docs"], assignment: "Feature-complete backend" },
      { week: 12, title: "Deploy & portfolio", topics: ["Hosting", "Env config", "Demo"], assignment: "Deployed API + write-up", milestone: "Capstone shipped" },
    ],
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Web Development",
    shortTitle: "Full Stack Web Development",
    summary: "Build modern web apps with HTML/CSS/JS, React, Next.js, Node, databases, and auth.",
    duration: "12 weeks",
    level: "Beginner to Intermediate",
    formats: ["Online", "Offline"],
    technologies: ["HTML/CSS", "JavaScript", "React", "Next.js", "Node.js"],
    skills: ["Component design", "Full-stack architecture", "Auth flows", "Deployment"],
    projects: ["E-commerce Platform", "Job Portal", "Admin Dashboard"],
    accent: "violet",
    accentClass: "from-indigo-400/20 via-transparent to-transparent",
    glowClass: "group-hover:shadow-[0_20px_48px_rgba(129,140,248,0.18)]",
    iconLabel: "FS",
    cover: "/projects/programs/prog-fullstack.jpg",
    curriculum: [
      { week: 1, title: "Web foundations", topics: ["HTML", "Semantic markup", "Accessibility"], assignment: "Static landing page" },
      { week: 2, title: "CSS & layouts", topics: ["Flex/Grid", "Responsive", "Design tokens"], assignment: "Responsive UI kit" },
      { week: 3, title: "JavaScript essentials", topics: ["ES modules", "Async", "DOM"], assignment: "Interactive UI module" },
      { week: 4, title: "Advanced JS + React start", topics: ["Components", "Props", "State"], assignment: "First React app" },
      { week: 5, title: "React state & hooks", topics: ["useEffect", "Context", "Forms"], assignment: "Stateful feature set" },
      { week: 6, title: "APIs with React", topics: ["Fetching", "Caching patterns", "Error UX"], assignment: "Data-driven UI", milestone: "SPA prototype" },
      { week: 7, title: "Next.js fundamentals", topics: ["App Router", "Routing", "Server components"], assignment: "Next.js starter app" },
      { week: 8, title: "Next.js data & UI", topics: ["Layouts", "Metadata", "Loading states"], assignment: "Multi-page product UI" },
      { week: 9, title: "Node & databases", topics: ["API routes", "SQL/NoSQL options", "Validation"], assignment: "Backend for the app" },
      { week: 10, title: "Authentication", topics: ["Sessions/JWT", "Protected routes", "Roles"], assignment: "Auth-gated features", milestone: "Auth complete" },
      { week: 11, title: "Full-stack application", topics: ["Feature polish", "Performance", "A11y"], assignment: "Capstone feature freeze" },
      { week: 12, title: "Deploy & portfolio", topics: ["Vercel/hosting", "Env", "Case study"], assignment: "Live app + portfolio", milestone: "Capstone shipped" },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity Fundamentals",
    shortTitle: "Cybersecurity Fundamentals",
    summary: "Learn networking, Linux security, web security fundamentals, and authorized lab assessment practices.",
    duration: "12 weeks",
    level: "Beginner",
    formats: ["Online", "Offline"],
    technologies: ["Networking", "Linux", "OWASP", "Burp Suite basics", "Reporting"],
    skills: ["Threat awareness", "Web security basics", "Lab assessment", "Clear reporting"],
    projects: ["Authorized Vulnerability Assessment Lab", "Web Security Testing Lab", "Security Audit Report"],
    accent: "cyan",
    accentClass: "from-amber-300/20 via-transparent to-transparent",
    glowClass: "group-hover:shadow-[0_20px_48px_rgba(251,191,36,0.16)]",
    iconLabel: "SEC",
    cover: "/projects/programs/prog-cyber.jpg",
    curriculum: [
      { week: 1, title: "Networking basics", topics: ["OSI/TCP-IP", "Ports", "Common protocols"], assignment: "Network mapping worksheet" },
      { week: 2, title: "Operating systems", topics: ["Windows/Linux overview", "Processes", "Logs"], assignment: "OS hardening checklist" },
      { week: 3, title: "Linux for security", topics: ["Permissions", "Users", "Services"], assignment: "Linux security lab" },
      { week: 4, title: "Security fundamentals", topics: ["CIA triad", "AuthN/AuthZ", "Threat models"], assignment: "Threat model for a sample app" },
      { week: 5, title: "Web security I", topics: ["HTTP", "Sessions", "OWASP intro"], assignment: "Find issues in a demo app" },
      { week: 6, title: "Web security II", topics: ["Injection classes", "XSS", "CSRF concepts"], assignment: "Document findings with evidence", milestone: "Web lab report v1" },
      { week: 7, title: "Authorized assessment", topics: ["Scope", "Rules of engagement", "Safe practice"], assignment: "Scoped assessment plan" },
      { week: 8, title: "Vulnerability assessment labs", topics: ["Recon", "Validation", "Severity"], assignment: "Lab vulnerability write-ups" },
      { week: 9, title: "Security testing", topics: ["Manual testing", "Tool-assisted checks", "False positives"], assignment: "Test case pack" },
      { week: 10, title: "Reporting", topics: ["Evidence", "Risk language", "Remediation advice"], assignment: "Professional finding report", milestone: "Audit draft" },
      { week: 11, title: "Capstone assessment", topics: ["End-to-end lab", "Prioritization", "Retest notes"], assignment: "Capstone assessment" },
      { week: 12, title: "Portfolio & presentation", topics: ["Case study", "Ethics", "Interview talking points"], assignment: "Portfolio report + walkthrough", milestone: "Capstone shipped" },
    ],
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
