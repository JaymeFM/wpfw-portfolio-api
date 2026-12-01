import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { deleteProject, getProject } from '../api/projects.js'
import { Button } from '../components/ui/button.jsx'

function ProjectDetail({ canEdit }) {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [deleted, setDeleted] = useState(false)
  const [deleteError, setDeleteError] = useState('')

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

  async function handleDelete() {
    if (!window.confirm('Weet je zeker dat je dit project wilt verwijderen?')) {
      return
    }

    try {
      await deleteProject(id)
      setDeleted(true)
    } catch (error) {
      setDeleteError(error.message)
    }
  }

  if (deleted) {
    return (
      <>
        <p role="status">Het project is verwijderd.</p>
        <Link to="/projects">Terug naar projecten</Link>
      </>
    )
  }

  if (loading) {
    return <p role="status">Project laden...</p>
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>
  }

  if (project === null) {
    return <p role="alert">Dit project bestaat niet.</p>
  }

  return (
    <article>
      <h1>{project.title}</h1>
      <p>Categorie: {project.category}</p>
      <p>Datum: {new Date(project.date).toLocaleDateString('nl-NL')}</p>
      <p>{project.description}</p>
      {project.gitHubUrl && <a href={project.gitHubUrl}>Bekijk op GitHub</a>}

      {canEdit && (
        <p className="actions">
          <Button asChild variant="outline">
            <Link to={`/projects/${project.id}/edit`}>Bewerken</Link>
          </Button>
          <Button type="button" variant="destructive" onClick={handleDelete}>Verwijderen</Button>
        </p>
      )}
      {deleteError && <p role="alert">{deleteError}</p>}
    </article>
  )
}

export default ProjectDetail
