import { Link } from 'react-router'

function ProjectCard({ project }) {
  return (
    <article>
      <h2>
        <Link to={`/projects/${project.id}`}>{project.title}</Link>
      </h2>
      <p>{project.category}</p>
    </article>
  )
}

export default ProjectCard
