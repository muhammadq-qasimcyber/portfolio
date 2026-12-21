export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary?: string;
  responsibilities: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "National CERT Pakistan",
    role: "AI and Software Developer Intern",
    period: "07/2026 – 08/2026",
    location: "Pakistan · TDC Directorate",
    summary:
      "Selected in the top 1% of 50,000+ applicants and completed an eight-week AI & Software Development internship at PKCERT's TDC Directorate from July 1 to August 28, 2026. Certificate ID: PKC-26-001069.",
    responsibilities: [
      "Built the National CERT AI-Powered Query and Incident Management System end-to-end with a React/Vite front end, Node.js/Express and Python/FastAPI REST API back ends, MySQL database schema, and OpenAI RAG integration.",
      "Implemented JWT authentication and role-based access control (RBAC) across front-end routes and back-end endpoints to restrict features and records by user role.",
      "Collaborated using Git version control and AI-assisted development workflows to implement, test, debug, and stabilize production application features.",
    ],
  },
  {
    company: "Center of Excellence in Artificial Intelligence",
    role: "AI Research Intern",
    period: "07/2026 – 09/2026",
    location: "Islamabad",
    summary:
      "Contributed to a research project, funded by the King Salman Center for Disability Research, on using AI to improve communication, accessibility, and independence for people with disabilities.",
    responsibilities: [
      "Built an AI-powered mobile app for children with autism, connecting Python ML models to a Flutter front end through REST APIs.",
      "Integrated LLM APIs (Groq, OpenAI, Anthropic) with structured prompt engineering for conversational and adaptive features.",
      "Optimized latency, accuracy, and responsiveness while working with researchers and developers.",
      "Tech: Python, Flutter, Machine Learning, LLM APIs, REST APIs",
    ],
  },
  {
    company: "Zarai Taraqiati Bank Limited (ZTBL), Head Office",
    role: "Information Security Intern",
    period: "09/2024 – 10/2024",
    location: "Islamabad",
    responsibilities: [
      "Assisted in application and network vulnerability assessments and monitored network traffic for suspicious activity.",
      "Managed enterprise security tools (firewalls, antivirus) to mitigate operational threats across banking infrastructure.",
      "Contributed to security policy documentation, regulatory compliance, and staff security awareness initiatives.",
    ],
  },
];
