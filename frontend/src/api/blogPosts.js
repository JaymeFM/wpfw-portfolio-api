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
