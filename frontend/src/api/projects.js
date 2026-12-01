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
