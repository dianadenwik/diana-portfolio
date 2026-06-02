import ProjectCard from './ProjectCard.tsx';

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  url?: string;
}

interface ProjectsProps {
  projects: Project[];
}

function Projects({ projects }: ProjectsProps) {

  // якщо порожній масив → покажи "No projects yet."
  if (projects.length === 0) return <p>No projects yet.</p>;

  return (
    <section>
      <h2>Projects</h2>
      <ul>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
          />
        ))}
      </ul>
    </section>
  );
}

export default Projects;