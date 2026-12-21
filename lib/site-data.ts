import type { LucideIcon } from "lucide-react";
import { CheckCircle2, Code2, Layers, Lightbulb } from "lucide-react";

export const site = {
  name: "Nathan Aina",
  firstName: "Nathan",
  role: "Web Developer",
  email: "ainanathan3@gmail.com",
  location: "Based on the internet",
  github: "https://github.com/ainanathan3-png",
  linkedin: "",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  status: string;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Daymark",
    category: "WEB APPLICATION",
    description: "A local-first goal tracker for daily targets, progress, and building momentum.",
    image: "/projects/daymark.png",
    imageAlt: "Screenshot of the Daymark dashboard showing daily progress, streaks, and targets",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live project",
    featured: true,
    liveUrl: "https://daymark-omega-ten.vercel.app",
    githubUrl: "https://github.com/ainanathan3-png/DAYMARK",
  },
  {
    number: "02",
    title: "Task Manager",
    category: "PRODUCTIVITY APP",
    description: "A minimal task manager for creating, organizing, and tracking everyday tasks.",
    image: "/projects/task-manager.png",
    imageAlt: "Screenshot of Task Manager with task input, search, and filters",
    technologies: ["JavaScript", "HTML", "CSS", "LocalStorage"],
    status: "Live project",
    featured: true,
    liveUrl: "https://taskmanager-drab-zeta.vercel.app",
    githubUrl: "https://github.com/ainanathan3-png/Task-Manager",
  },
  {
    number: "03",
    title: "Taskflow",
    category: "WEB APPLICATION",
    description: "A focused workspace for bringing projects, priorities, and next steps together.",
    image: "/projects/taskflow.svg",
    imageAlt: "Illustration of a project workspace",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    status: "Live project",
    featured: false,
    liveUrl: "https://t-iny-ai.vercel.app",
    githubUrl: "https://github.com/ainanathan3-png/TIny-AI",
  },
];

export type Interest = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const interests: Interest[] = [
  { title: "Web development", description: "Building interactive experiences with modern tools for the web.", icon: Code2 },
  { title: "Productivity tools", description: "Exploring practical ways to organize tasks, goals, and daily progress.", icon: CheckCircle2 },
  { title: "Thoughtful interfaces", description: "Creating clear, approachable interfaces that make tools easier to use.", icon: Layers },
  { title: "Learning by building", description: "Developing ideas through hands-on projects and experimentation.", icon: Lightbulb },
];
