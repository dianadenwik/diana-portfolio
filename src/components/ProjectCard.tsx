interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  url?: string;
}

function ProjectCard({ title, description, techStack, url }: ProjectCardProps) {
  return (
    <li>
      <h3>{title}</h3>

      <p>{description}</p>

      {techStack.length > 0 && <small>{techStack.join(", ")}</small>}

      {url && url !== "" && <a href={url}>View project</a>}
    </li>
  );
}

export default ProjectCard;
