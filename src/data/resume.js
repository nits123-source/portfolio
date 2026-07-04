export const profile = {
  name: "Amit Kumar",
  role: "Software Engineer III",
  location: "Bengaluru, India",
  phone: "6006026830",
  email: "nitsrg2001@gmail.com",
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    leetcode: "https://leetcode.com",
    gfg: "https://geeksforgeeks.org",
  },
  summary:
    "Frontend-focused Software Engineer with 4+ years of experience building scalable React/Next.js applications across e-commerce, healthtech, and edtech domains. Currently building marketplace catalog systems at Walmart. Experienced in building GenAI-powered frontend interfaces and agentic AI workflows.",
  focus: ["React", "Next.js", "TypeScript", "GenAI / Agentic AI"],
  yearsExperience: "4+",
};

export const experience = [
  {
    hash: "a1c9f3e",
    company: "Walmart Global Tech",
    location: "Bengaluru, India",
    role: "Software Engineer 3 — Marketplace Item Team",
    date: "Dec 2025 — Present",
    branch: "main",
    points: [
      "Build frontend workflows for item setup on the Seller Center portal, enabling third-party sellers to onboard and manage catalog items on the marketplace platform.",
      "Develop UI for complex e-commerce item relationships including Virtual Pack, Virtual Bundle, and Multibox configurations, improving catalog flexibility for sellers.",
      "Implement and optimize variant creation and variant management flows, streamlining how sellers group and update related item attributes at scale.",
    ],
  },
  {
    hash: "7d2b881",
    company: "Eka.care",
    location: "Bengaluru, India",
    role: "Software Development Engineer",
    date: "Dec 2024 — Nov 2025",
    branch: "main",
    points: [
      "Led and mentored a frontend engineering team, driving delivery of multiple high-impact modules while ensuring code quality, scalability, and long-term maintainability.",
      "Designed and delivered reusable frontend SDKs consumed by Android and iOS teams via WebView, eliminating duplicate code and ensuring consistency across platforms; scaled reliably to 1M+ users.",
      "Collaborated cross-functionally with backend, mobile, design, and product teams; drove performance and accessibility optimizations across digital health workflows.",
    ],
  },
  {
    hash: "3f08e5c",
    company: "Yash Technology",
    location: "Indore, India",
    role: "Software Engineer",
    date: "Feb 2022 — Nov 2024",
    branch: "main",
    points: [
      "Independently built and deployed frontend applications for multiple Generative AI use cases end-to-end, using React, Next.js, and TypeScript, focused on seamless interaction with backend AI models and APIs.",
      "Collaborated with AI engineers and product teams to translate complex model outputs into usable, production-ready frontend experiences.",
    ],
  },
];

export const projects = [
  {
    name: "auth-sdk",
    stack: ["React.js", "TypeScript", "Tailwind", "Go", "AWS"],
    date: "Dec 2024 — Present",
    description:
      "Unified authentication system supporting mobile OTP, email, Google, Apple, and workspace-based login; packaged as a reusable SDK consumed via WebView by Android and iOS apps.",
    stat: "1M+ live users",
    color: "var(--gold)",
  },
  {
    name: "test-yatra",
    stack: ["React.js", "Next.js", "Node.js", "Socket.IO", "Firebase"],
    date: "Dec 2024 — Present",
    description:
      "Full-stack institute management platform for 10+ educational institutions with real-time test creation, analytics dashboards, multi-tenant RBAC, and Razorpay payments.",
    stat: "-60% admin overhead · -70% content time",
    color: "var(--teal)",
  },
  {
    name: "cloud-billing-dashboard",
    stack: ["React.js", "Node.js", "AWS", "GCP", "Azure"],
    date: "Jun 2023 — Dec 2023",
    description:
      "Unified dashboard consolidating GCP, Azure, and AWS billing data into a single view, improving cost allocation accuracy and reducing cloud overspending.",
    stat: "+30% allocation accuracy · -20% overspend",
    color: "var(--rose)",
  },
];

export const skills = {
  languages: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"],
  frontend: [
    "React.js",
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "Responsive Design",
    "Web Accessibility (a11y)",
    "Performance Optimization",
  ],
  backend: ["Node.js", "Express.js", "REST APIs", "WebView Integration", "Socket.IO"],
  genai: [
    "LLMs",
    "Agentic AI",
    "LangChain",
    "LangGraph",
    "RAG",
    "Vector Databases",
    "Prompt Engineering",
  ],
  cloud: ["AWS", "GCP", "Azure", "MongoDB", "Firebase"],
  tools: ["Git", "GitHub", "VS Code", "Cursor", "GitHub Copilot", "Postman", "Agile/Scrum"],
};

export const education = {
  school: "National Institute of Technology Srinagar",
  location: "Srinagar, Jammu and Kashmir",
  degree: "Bachelor of Technology in Information Technology",
  date: "Jul 2018 — Jun 2022",
  coursework: [
    "Data Structures",
    "Algorithms Analysis",
    "Software Methodology",
    "Database Management",
    "Computer Networks",
    "Object-Oriented Programming",
    "Systems Programming",
    "Web Development",
    "Agile Methodology",
  ],
};

export const achievements = ["Solved 900+ DSA problems across LeetCode and GeeksforGeeks"];
