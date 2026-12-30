import type { DrawingName } from "@/components/drawings";

export type Project = {
  name: string;
  /** What was hard or missing before this existed. */
  problem: string;
  /** What was built. Shown as "What we built" when `team` is set. */
  built: string;
  stack?: string[];
  /** Sensor or data inputs, for projects where these matter. */
  data?: string[];
  /** For example "Team project" or "Team of 4". Leave out for solo work. */
  team?: string;
  /** For example "in progress". */
  status?: string;
  award?: string;
  /** Full URL. The repository link appears only when this is set. */
  repo?: string;
  /** A drawing from components/drawings.tsx. Optional. */
  drawing?: DrawingName;
  /** Full-width card at the top of the list. */
  featured?: boolean;
};

// Projects appear on the site in this order. To add one, add an object here.
export const projects: Project[] = [
  {
    name: "Touge",
    drawing: "touge",
    featured: true,
    problem:
      "Answering a question about my own work can mean checking GitHub, email, calendar and files one by one.",
    built:
      "A personal AI agent that runs on my laptop. It answers from GitHub, email, calendar and files, and asks for approval before proposing changes.",
    stack: ["Python", "Rust", "Ollama"],
  },
  {
    name: "AgentGuard",
    drawing: "agentguard",
    featured: true,
    problem: "Prompt injection can push a chat agent into actions its user never asked for.",
    built:
      "A chat agent with a deterministic firewall against prompt injection. The model proposes actions, and code decides.",
    stack: ["FastAPI", "React", "Ollama"],
  },
  {
    name: "Fee Reminder",
    problem: "Small businesses need to know who owes them money and follow up on it.",
    built: "An API and an Android app that track dues and send WhatsApp reminder links.",
    stack: ["FastAPI", "PostgreSQL", "Flutter"],
  },
  {
    name: "Prospect Intelligence",
    problem:
      "Sales prospects have to be found and researched before anyone can tell which ones to contact.",
    built: "A system that finds, researches and scores sales prospects.",
    stack: ["FastAPI", "PostgreSQL", "LLMs"],
    team: "Team project",
  },
  {
    name: "CrashGuard",
    problem:
      "After a crash, two things matter: knowing that it happened and knowing how severe it was.",
    built:
      "Crash detection and severity scoring, tested in simulation. The hardware has not been built or tested yet.",
    stack: ["ESP32", "Python"],
    team: "Team of 4",
    status: "in progress",
  },
  {
    name: "RoadWatch",
    problem: "Road conditions need to be monitored so that bad stretches can be found.",
    built: "Road condition monitoring from IMU and GPS data.",
    data: ["IMU", "GPS"],
    team: "Team project",
    award: "Top 20 Finalist, IIT Madras Road Safety Hackathon 2026",
  },
];
