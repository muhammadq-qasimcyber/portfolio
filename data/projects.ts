export interface Project {
  name: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    name: "PKCERT Office Automation System with RAG Chatbot and Notice Classifier",
    description:
      "Final-year project (10/2026 – Present), supervised by Dr. Saad Bashir Alvi. Co-designing, in a two-member team with industrial co-supervisor Assistant Director Irfan Mustafa (PKCERT), a full-stack internal web platform managing notices, approvals, meetings, tasks, and delegation through auditable workflows with role- and authority-based access control. Building a permission-filtered RAG chatbot that enforces access control inside vector retrieval so restricted passages never reach the language model, returning source-cited answers. Developing an automated notice classifier comparing a TF-IDF baseline against a fine-tuned BERT model with human-in-the-loop confirmation and adversarial OWASP LLM access-control evaluation.",
    category: "AI & Full-Stack",
    technologies: [
      "React",
      "Node.js",
      "MySQL",
      "Python",
      "scikit-learn",
      "PyTorch/TensorFlow",
      "Hugging Face Transformers",
      "FAISS/Chroma",
      "JWT",
      "RBAC",
    ],
  },
  {
    name: "Nerve Banking System",
    description:
      "Full-stack web banking application supporting user registration, secure session authentication, account balance tracking, and fund transfer CRUD operations backed by a normalized MySQL schema.",
    category: "Database",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "XAMPP"],
  },
  {
    name: "Smart Code Learning App",
    description:
      "Cross-platform mobile coding education app with a Python Flask REST backend serving a Naive Bayes recommendation model, with user progress synchronized across SQLite and Firebase/Firestore.",
    category: "Mobile Development",
    technologies: ["Flutter", "Dart", "Python", "Flask", "Naive Bayes", "SQLite", "Firebase/Firestore"],
  },
  {
    name: "Stack-Based Multi-Pass Frequency Analyzer",
    description:
      "Low-level multi-pass frequency analyzer implemented in Assembly Language using custom stack data structures and memory addressing in CPU SIM.",
    category: "Systems / Architecture",
    technologies: ["CPU SIM", "Assembly Language", "Stack Data Structure", "Computer Architecture"],
  },
];
