
import { Experience, SkillCategory, Education, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Viswanathan V",
  role: "Full-stack AI/ML Engineer",
  email: "viswaschyl@gmail.com",
  phone: "+91 9042094788",
  linkedin: "linkedin.com/in/viswanathan-v-482a9614a",
  github: "github.com/viswa-z1",
  summary: "Full-stack AI/ML engineer with 3 years of experience building end-to-end enterprise level AI applications and agentic AI systems. Strong proficiency in Python, FastAPI, and React, with proven experience designing APIs, systems, microservices, and deploying in cloud-native platforms."
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Hexaware Technologies - GenAI center of excellence",
    location: "Chennai, India",
    role: "GEN AI Engineer",
    period: "March 2025 – Present",
    points: [
      "Designed and implemented backend services and REST APIs in Python (FastAPI) to support agentic AI workflows.",
      "Built internal web interfaces and dashboards using React to test and observe agent execution.",
      "Delivered TensaiMitra, an internal AI platform featuring automated resume builders and conversational chatbots.",
      "Implemented LLM-powered pipelines using Azure OpenAI and LangGraph.",
      "Containerized services using Docker and deployed workloads on Azure Kubernetes Service (AKS)."
    ]
  },
  {
    company: "Tata Consultancy Services - ML / Data Platform",
    location: "Chennai, India",
    role: "Software Engineer",
    period: "Sep 2020 – Sep 2022",
    points: [
      "Built backend data and ML services using Python and SQL supporting ingestion and preprocessing.",
      "Designed cloud-deployed services with focus on scalability and performance.",
      "Developed reusable platform components supporting experimentation and analytics workflows."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Intelligence",
    skills: ["LangGraph", "RAG", "BERT", "Agentic Workflows", "LLMs", "Vector DBs"]
  },
  {
    title: "Backend",
    skills: ["Python", "FastAPI", "Microservices", "REST APIs", "Websockets"]
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"]
  },
  {
    title: "Cloud",
    skills: ["Azure", "Docker", "AKS", "AWS", "PostgreSQL", "MongoDB"]
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "M.Tech – AI & ML",
    institution: "BITS Pilani",
    period: "Expected 2027"
  },
  {
    degree: "B.Tech – Information Technology",
    institution: "SRM Institute of Science and Technology",
    period: "2020"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Azure AI Engineer Associate",
    issuer: "Microsoft"
  }
];
