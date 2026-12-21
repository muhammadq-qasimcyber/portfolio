export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages used across coursework and projects.",
    icon: "Code2",
    items: ["Python", "C++", "Java", "JavaScript", "PHP", "SQL"],
  },
  {
    title: "AI Coding & Collaboration",
    description: "AI-assisted workflows and team version control.",
    icon: "Palette",
    items: ["Cursor", "GitHub Copilot", "Claude Code", "Git", "GitHub", "Figma"],
  },
  {
    title: "Web and App Development",
    description: "Building and shipping full-stack web and mobile features.",
    icon: "Layers",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "Django",
      "Flutter",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Databases",
    description: "Relational, NoSQL, and vector stores used in project work.",
    icon: "Database",
    items: ["MySQL", "SQLite", "Firebase/Firestore", "FAISS/Chroma"],
  },
  {
    title: "LLM & AI Engineering",
    description: "Applied AI work spanning RAG, agents, and LLM APIs.",
    icon: "Brain",
    items: ["Prompt Engineering", "AI Agents", "RAG", "Groq", "OpenAI", "Anthropic"],
  },
  {
    title: "OS & Networking",
    description: "Linux tooling, secure access control, and network fundamentals.",
    icon: "Shield",
    items: ["Linux (Ubuntu)", "Bash", "JWT", "RBAC", "OpenVPN", "IPSEC", "WireGuard"],
  },
];
