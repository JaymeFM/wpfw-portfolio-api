import { Link } from 'react-router'
import { Card, CardDescription, CardHeader, CardTitle } from './ui/card.jsx'

function ProjectCard({ project }) {
  return (
    <article>
      <Link to={`/projects/${project.id}`}>
        <Card>
          <CardHeader>
            <CardTitle>
              <h2>{project.title}</h2>
            </CardTitle>
            <CardDescription>{project.category}</CardDescription>
          </CardHeader>
        </Card>
      </Link>
    </article>
  )
}

export default ProjectCard
