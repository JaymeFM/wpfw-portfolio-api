import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { createBlogPost, getBlogPost, updateBlogPost } from '../api/blogPosts.js'

function BlogPostForm() {
  const { id } = useParams()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [publishedAt, setPublishedAt] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [savedBlogPost, setSavedBlogPost] = useState(null)

  useEffect(() => {
    if (!id) {
      return
    }

    getBlogPost(id)
      .then((blogPost) => {
        if (blogPost === null) {
          setErrorMessage('Deze blogpost bestaat niet.')
          return
        }

        setTitle(blogPost.title)
        setContent(blogPost.content)
        setPublishedAt(blogPost.publishedAt.slice(0, 16))
      })
      .catch((error) => setErrorMessage(error.message))
  }, [id])

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSavedBlogPost(null)

    if (title.trim() === '' || content.trim() === '' || publishedAt === '') {
      setErrorMessage('Titel, inhoud en publicatiedatum zijn verplicht.')
      return
    }

    const blogPost = { title, content, publishedAt }

    try {
      if (id) {
        setSavedBlogPost(await updateBlogPost(id, blogPost))
      } else {
        setSavedBlogPost(await createBlogPost(blogPost))
      }
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  return (
    <>
      <h1>{id ? 'Blogpost bewerken' : 'Nieuwe blogpost'}</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Titel</label>
          <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>

        <div>
          <label htmlFor="content">Inhoud</label>
          <textarea id="content" value={content} onChange={(event) => setContent(event.target.value)} />
        </div>

        <div>
          <label htmlFor="publishedAt">Publicatiedatum</label>
          <input id="publishedAt" type="datetime-local" value={publishedAt} onChange={(event) => setPublishedAt(event.target.value)} />
        </div>

        <button type="submit">Opslaan</button>
      </form>

      {errorMessage && <p role="alert">{errorMessage}</p>}
      {savedBlogPost && (
        <p role="status">
          Blogpost opgeslagen. <Link to={`/blog/${savedBlogPost.id}`}>Bekijk de blogpost</Link>.
        </p>
      )}
    </>
  )
}

export default BlogPostForm
