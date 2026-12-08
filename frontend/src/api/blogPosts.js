import { getCsrfToken } from './csrf.js'

export async function getBlogPosts() {
  const response = await fetch('/api/blogposts')

  if (!response.ok) {
    throw new Error('De blogposts konden niet worden opgehaald.')
  }

  return response.json()
}

export async function getBlogPost(id) {
  const response = await fetch(`/api/blogposts/${id}`)

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('De blogpost kon niet worden opgehaald.')
  }

  return response.json()
}

export async function createBlogPost(blogPost) {
  const response = await fetch('/api/blogposts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': await getCsrfToken() },
    body: JSON.stringify(blogPost),
  })

  if (!response.ok) {
    throw new Error(await getErrorMessage(response))
  }

  return response.json()
}

export async function updateBlogPost(id, blogPost) {
  const response = await fetch(`/api/blogposts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': await getCsrfToken() },
    body: JSON.stringify(blogPost),
  })

  if (!response.ok) {
    throw new Error(await getErrorMessage(response))
  }

  return response.json()
}

export async function deleteBlogPost(id) {
  const response = await fetch(`/api/blogposts/${id}`, {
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
    return 'Je bent niet ingelogd (401). Log in om blogposts te beheren.'
  }

  if (response.status === 403) {
    return 'Je hebt geen rechten (403). Alleen een Editor of Admin mag blogposts beheren.'
  }

  if (response.status === 404) {
    return 'Deze blogpost bestaat niet.'
  }

  return 'Er ging iets mis. Probeer het later opnieuw.'
}
