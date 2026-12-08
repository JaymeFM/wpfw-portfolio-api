import { getCsrfToken } from './csrf.js'

export async function getProjects() {
  const response = await fetch('/api/projects')

  if (!response.ok) {
    throw new Error('De projecten konden niet worden opgehaald.')
  }

  return response.json()
}

export async function getProject(id) {
  const response = await fetch(`/api/projects/${id}`)

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Het project kon niet worden opgehaald.')
  }

  return response.json()
}

export async function createProject(project) {
  const response = await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': await getCsrfToken() },
    body: JSON.stringify(project),
  })

  if (!response.ok) {
    throw new Error(await getErrorMessage(response))
  }

  return response.json()
}

export async function updateProject(id, project) {
  const response = await fetch(`/api/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': await getCsrfToken() },
    body: JSON.stringify(project),
  })

  if (!response.ok) {
    throw new Error(await getErrorMessage(response))
  }

  return response.json()
}

export async function deleteProject(id) {
  const response = await fetch(`/api/projects/${id}`, {
    method: 'DELETE',
    headers: { 'X-CSRF-TOKEN': await getCsrfToken() },
  })

  if (!response.ok) {
    throw new Error(await getErrorMessage(response))
  }
}

async function getErrorMessage(response) {
  if (response.status === 400) {
    return response.json()
  }

  if (response.status === 401) {
    return 'Je bent niet ingelogd (401). Log in om projecten te beheren.'
  }

  if (response.status === 403) {
    return 'Je hebt geen rechten (403). Alleen een Editor of Admin mag projecten beheren.'
  }

  if (response.status === 404) {
    return 'Dit project bestaat niet.'
  }

  return 'Er ging iets mis. Probeer het later opnieuw.'
}
