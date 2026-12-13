// Personal details from Diya's supplied about.html and subsequent instructions.
// Skills, projects, project links, and achievements from Diya's supplied résumé.
export const profile = {
  name: "Diya Virmani",
  location: "New Delhi",
  email: "diyavirmani41@gmail.com",
  github: "https://github.com/diyaavirmani",
  githubUsername: "diyaavirmani",
  linkedin: "https://www.linkedin.com/in/diya-virmani-3bb62b1a0/",
  resume: "/diya-resume.pdf",
  portrait: "/diya-portrait.jpg",
  introduction: "I like to work on agentic systems, RAG pipelines, and study core ML/DL architectures.",
  education: "B.Tech AI & DS · VIPS-TC · Graduating 2027",
  perspective: "To me, an idea and a product are just two ends of the same rope, and everything in between is the part people rarely see: the failed attempts, the rewrites, the late fixes, the ‘this should work’ moments that somehow don’t, and the small breakthroughs that finally make it real.",
  hobbies: "When I'm not pushing commits, I'm at the gym, lost in a book, or somewhere in a fictional world I refuse to leave. Reconnecting with the hobbies I gave up. Turns out you don't have to choose.",
};
export const roles = ["Developer", "Agentic systems · RAG", "B.Tech AI & DS"];
export const music = {
  title: "Style (Taylor's Version)",
  artist: "Taylor Swift",
  album: "1989 (Taylor's Version)",
  cover: "/1989-taylors-version.jpg",
  youtube: "https://www.youtube.com/watch?v=2JgvVfOfoWI",
};
export const projects = [
  {
    name: "Scam Bait AI",
    href: "https://github.com/diyaavirmani/scam-bait-ai",
    description: "An AI honeypot that engages scammers on Telegram and calls.",
    details: "An AI honeypot that engages scammers on Telegram and phone calls. Uses FastAPI and LangGraph to classify scams and extract threat indicators.",
  },
  {
    name: "FLOWITS",
    href: "https://github.com/diyaavirmani/Flowits",
    description: "Predicts traffic incident severity and plans safer diversions.",
    details: "A traffic-control system trained on 8,057 Bengaluru incidents. Predicts severity, maps spatial risk zones, and plans diversions with NetworkX.",
  },
  {
    name: "Telecom Standards Assistant",
    href: "https://github.com/diyaavirmani/Telecom-Standards-Assistant-",
    description: "Answers 3GPP standards questions with verified citations.",
    details: "An evidence-gated RAG assistant for 3GPP standards, using Pinecone and reranking to return verified citations and refuse unsupported answers.",
  },
  {
    name: "Pancake: Agentic Coding Assistant",
    href: "https://github.com/diyaavirmani/probable-pancake",
    description: "An agentic coding assistant with approval-gated file edits.",
    details: "An agentic coding assistant with Ask, Plan, and Agent modes in a terminal UI and Telegram. File edits stay sandboxed until user approval.",
  },
];
export const achievements = [
  { name: "OpenAI DevDay Exchange Hackathon", result: "2nd place" },
  { name: "Kestra Hacktoberfest", result: "Honorable mention · $100" },
  { name: "Hermes Buildathon", result: "Top 5 finalist" },
  { name: "OpenAI Codex Community Hackathon", result: "Top 6 finalist" },
  { name: "GUVI India AI Impact Buildathon", result: "Top 2% nationally" },
  { name: "Hacktivate", result: "2nd place" },
  { name: "FrostByte Hack", result: "Theme winner · $100" },
];

export const leadershipRoles = [
  {
    role: "Head of Operations",
    organization: "Entrepreneurship Cell (E-Cell) · VIPS",
    date: "2023 – 2026",
    items: ["I coordinated teams, sponsorships, partnerships and event logistics for entrepreneurship initiatives at VIPS."],
  },
];

export type Experience = {
  company: string;
  role: string;
  date: string;
  location?: string;
  items: string[];
};

export const experience: Experience[] = [
  {
    company: "Ethinos",
    role: "AI Developer Intern",
    date: "Oct 2026 – Present",
    items: [
      "I built PublishPDF to turn company reports into validated web pages that AI systems can read. I recovered 41 missing pages across 30 test reports and cut rebuild times after design changes from about 30 seconds to 2–4 seconds.",
      "I merged 11 pull requests into FeedGraph’s Python and FastAPI pipeline. It uses Gemini to enrich Shopify catalogs for Google and Meta. I also fixed a bug that hid products added manually or by CSV.",
    ],
  },
  {
    company: "Prewery Private Limited",
    role: "Software Development Intern",
    date: "Jul 2026 – Aug 2026",
    location: "Janakpuri, New Delhi",
    items: ["I built Express.js and MongoDB APIs for a creator platform. They processed Meta webhooks, verified tags and sent automated messages through the Instagram Graph API."],
  },
  {
    company: "Sansoftech",
    role: "Generative AI & Prompt Engineering Intern",
    date: "Jun 2025 – Jul 2025",
    items: ["I built a Python assistant that retrieves passages from company documents and answers questions about them. It cut the time people spent finding information by roughly 30%."],
  },
];

export type Skill = { name: string };
const toSkills = (names: string[]): Skill[] => names.map((name) => ({ name }));
export const skillGroups = [
  {
    name: "Technology",
    base: toSkills(["Machine Learning", "Deep Learning", "Computer Vision"]),
    more: toSkills(["NLP", "Generative AI", "Large Language Models (LLMs)", "RAG", "Agentic AI", "Prompt Engineering", "Knowledge Engineering"]),
  },
  {
    name: "Data Science",
    base: toSkills(["Exploratory Data Analysis (EDA)", "Data Analytics", "Data Quality"]),
    more: toSkills(["Data Cleaning", "Data Preprocessing", "Feature Engineering", "Model Training", "Model Evaluation", "Model Validation", "Benchmarking", "Data Pipelines", "Data Visualization"]),
  },
  {
    name: "Libraries & Frameworks",
    base: toSkills(["PyTorch", "TensorFlow", "scikit-learn"]),
    more: toSkills(["OpenCV", "YOLO", "Hugging Face", "LangChain", "LangGraph", "FastAPI", "Streamlit", "SQLAlchemy"]),
  },
  {
    name: "Data & Automation Tools",
    base: toSkills(["SQL", "SQLite", "Pinecone"]),
    more: toSkills(["n8n"]),
  },
  {
    name: "Development & Deployment",
    base: toSkills(["Python", "REST APIs", "Docker"]),
    more: toSkills(["AWS", "Render"]),
  },
];
