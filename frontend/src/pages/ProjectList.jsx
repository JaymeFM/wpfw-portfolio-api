import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getProjects } from '../api/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import { Button } from '../components/ui/button.jsx'

function ProjectList({ canEdit }) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    getProjects()
      .then((data) => setProjects(data))
      .catch((error) => setErrorMessage(error.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h1>Projecten</h1>
      {canEdit && (
        <Button asChild>
          <Link to="/projects/new">Nieuw project</Link>
        </Button>
      )}

      {loading && <p role="status">Projecten laden...</p>}
      {errorMessage && <p role="alert">{errorMessage}</p>}
      {!loading && !errorMessage && projects.length === 0 && <p role="status">Er zijn nog geen projecten.</p>}

      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default ProjectList
