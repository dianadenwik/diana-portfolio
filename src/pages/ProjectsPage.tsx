import { useState } from "react";
import Projects from "../components/Projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  url?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Portfolio Page",
    description:
      "Personal portfolio built with HTML and CSS. Includes dark mode toggle and contact form.",
    techStack: ["HTML", "CSS"],
    url: "",
  },
  {
    id: 2,
    title: "HackYourFuture Cookbook",
    description:
      "Full-stack recipe web app built as a group project. I built the backend with SQLite, REST API endpoints, and an AI feature using GitHub Models.",
    techStack: ["Node.js", "SQLite", "Express", "TypeScript"],
    url: "",
  },
  {
    id: 3,
    title: "Team Page",
    description:
      "React practice project showing a team of people with cards, online status, and CSS styling.",
    techStack: ["React", "TypeScript", "Vite"],
    url: "",
  },
];

export function ProjectsPage() {
  useDocumentTitle("Projects — Diana Chukhrai");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  return (
    <Projects
      projects={projects}
      activeFilter={activeFilter}
      onFilterChange={setActiveFilter}
    />
  );
}
