import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { createProject, getProject, updateProject } from '../api/projects.js'
import { Button } from '../components/ui/button.jsx'
import { Input } from '../components/ui/input.jsx'
import { Label } from '../components/ui/label.jsx'
import { Textarea } from '../components/ui/textarea.jsx'

function ProjectForm() {
  const { id } = useParams()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [gitHubUrl, setGitHubUrl] = useState('')
  const [date, setDate] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [savedProject, setSavedProject] = useState(null)

  useEffect(() => {
    if (!id) {
      return
    }

    getProject(id)
      .then((project) => {
        if (project === null) {
          setErrorMessage('Dit project bestaat niet.')
          return
        }

        setTitle(project.title)
        setDescription(project.description)
        setCategory(project.category)
        setGitHubUrl(project.gitHubUrl ?? '')
        setDate(project.date)
      })
      .catch((error) => setErrorMessage(error.message))
  }, [id])

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSavedProject(null)

    if (title.trim() === '' || description.trim() === '' || category.trim() === '' || date === '') {
      setErrorMessage('Titel, beschrijving, categorie en datum zijn verplicht.')
      return
    }

    const project = { title, description, category, gitHubUrl, date }

    try {
      if (id) {
        setSavedProject(await updateProject(id, project))
      } else {
        setSavedProject(await createProject(project))
      }
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  return (
    <>
      <h1>{id ? 'Project bewerken' : 'Nieuw project'}</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="title">Titel</Label>
          <Input id="title" value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>

        <div>
          <Label htmlFor="description">Beschrijving</Label>
          <Textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} />
        </div>

        <div>
          <Label htmlFor="category">Categorie</Label>
          <Input id="category" value={category} onChange={(event) => setCategory(event.target.value)} />
        </div>

        <div>
          <Label htmlFor="gitHubUrl">GitHub-link (optioneel)</Label>
          <Input id="gitHubUrl" type="url" value={gitHubUrl} onChange={(event) => setGitHubUrl(event.target.value)} />
        </div>

        <div>
          <Label htmlFor="date">Datum</Label>
          <Input id="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </div>

        <Button type="submit">Opslaan</Button>
      </form>

      {errorMessage && <p role="alert">{errorMessage}</p>}
      {savedProject && (
        <p role="status">
          Project opgeslagen. <Link to={`/projects/${savedProject.id}`}>Bekijk het project</Link>.
        </p>
      )}
    </>
  )
}

export default ProjectForm
