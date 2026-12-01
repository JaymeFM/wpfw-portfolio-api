import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getProject } from '../api/projects.js'

function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let ignore = false

    getProject(id)
      .then((data) => {
        if (!ignore) {
          setProject(data)
          setErrorMessage('')
          setLoading(false)
        }
      })
      .catch((error) => {
        if (!ignore) {
          setErrorMessage(error.message)
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [id])

  if (loading) {
    return <p>Project laden...</p>
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>
  }

  if (project === null) {
    return <p>Dit project bestaat niet.</p>
  }

  return (
    <article>
      <h1>{project.title}</h1>
      <p>Categorie: {project.category}</p>
      <p>Datum: {new Date(project.date).toLocaleDateString('nl-NL')}</p>
      <p>{project.description}</p>
      {project.gitHubUrl && <a href={project.gitHubUrl}>Bekijk op GitHub</a>}
    </article>
  )
}

export default ProjectDetail
