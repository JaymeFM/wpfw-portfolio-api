import { useEffect, useState } from 'react'
import { getProjects } from '../api/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

function ProjectList() {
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

      {loading && <p>Projecten laden...</p>}
      {errorMessage && <p>{errorMessage}</p>}
      {!loading && !errorMessage && projects.length === 0 && <p>Er zijn nog geen projecten.</p>}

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
