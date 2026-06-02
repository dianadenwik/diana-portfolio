import ProjectCard from "./ProjectCard.tsx";

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  url?: string;
}

interface ProjectsProps {
  projects: Project[];
  activeFilter: string | null;
  onFilterChange: (tag: string | null) => void;
}

function Projects({ projects, activeFilter, onFilterChange }: ProjectsProps) {
  const allTags: string[] = [];
  for (const project of projects) {
    for (const tag of project.techStack) {
      if (!allTags.includes(tag)) {
        allTags.push(tag);
      }
    }
  }

  const filtered = [];
  for (const project of projects) {
    if (activeFilter === null) {
      filtered.push(project);
    } else if (project.techStack.includes(activeFilter)) {
      filtered.push(project);
    }
  }

  return (
    <section className="projects">
      <h2>Projects</h2>

      <div className="filter-buttons">
        <button
          onClick={() => onFilterChange(null)}
          className={activeFilter === null ? "filter-btn active" : "filter-btn"}
        >
          All
        </button>

        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onFilterChange(tag)}
            className={
              activeFilter === tag ? "filter-btn active" : "filter-btn"
            }
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length === 0 && <p>No projects match this filter.</p>}

      <ul>
        {filtered.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </ul>
    </section>
  );
}

export default Projects;
