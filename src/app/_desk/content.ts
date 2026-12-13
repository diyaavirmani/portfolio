// Portfolio copy and the four skill groups shown on the desk.
import { achievements, experience, leadershipRoles, music, profile } from "@/lib/portfolio";

export { achievements, experience, leadershipRoles, music, profile };

export const role = "Developer · Agentic systems, RAG & ML";

// From the site's "When I'm not pushing commits…" paragraph.
export const interests = ["The gym", "Books", "Fictional worlds", "Hobbies I'm picking back up"];

export const quote = {
  text: "The more I study, the more insatiable do I feel my genius for it to be.",
  author: "Ada Lovelace",
  note: "World's first computer programmer",
};

// The site's five skill groups regrouped into four; every skill is kept.
export const skills = [
  { name: "AI & machine learning", items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Generative AI", "LLMs", "RAG", "Agentic AI", "Prompt Engineering", "Knowledge Engineering"] },
  { name: "Frameworks", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "YOLO", "Hugging Face", "LangChain", "LangGraph", "FastAPI", "Streamlit", "SQLAlchemy"] },
  { name: "Data work", items: ["EDA", "Data Analytics", "Data Quality", "Cleaning & Preprocessing", "Feature Engineering", "Model Training", "Evaluation & Validation", "Benchmarking", "Data Pipelines", "Data Visualization"] },
  { name: "Build & ship", items: ["Python", "SQL", "SQLite", "Pinecone", "n8n", "REST APIs", "Docker", "AWS", "Render"] },
];

export const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: `github.com/${profile.githubUsername}`, href: profile.github },
  { label: "LinkedIn", value: "in/diya-virmani", href: profile.linkedin },
  { label: "Résumé", value: "PDF", href: profile.resume },
];
