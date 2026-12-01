import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { deleteBlogPost, getBlogPost } from '../api/blogPosts.js'
import { Button } from '../components/ui/button.jsx'

function BlogPostDetail({ canEdit }) {
  const { id } = useParams()
  const [blogPost, setBlogPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [deleted, setDeleted] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  useEffect(() => {
    let ignore = false

    getBlogPost(id)
      .then((data) => {
        if (!ignore) {
          setBlogPost(data)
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
    if (!window.confirm('Weet je zeker dat je deze blogpost wilt verwijderen?')) {
      return
    }

    try {
      await deleteBlogPost(id)
      setDeleted(true)
    } catch (error) {
      setDeleteError(error.message)
    }
  }

  if (deleted) {
    return (
      <>
        <p role="status">De blogpost is verwijderd.</p>
        <Link to="/blog">Terug naar de blog</Link>
      </>
    )
  }

  if (loading) {
    return <p role="status">Blogpost laden...</p>
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>
  }

  if (blogPost === null) {
    return <p role="alert">Deze blogpost bestaat niet.</p>
  }

  return (
    <article>
      <h1>{blogPost.title}</h1>
      <p>Gepubliceerd: {new Date(blogPost.publishedAt).toLocaleDateString('nl-NL')}</p>
      <p>{blogPost.content}</p>

      {canEdit && (
        <p className="actions">
          <Button asChild variant="outline">
            <Link to={`/blog/${blogPost.id}/edit`}>Bewerken</Link>
          </Button>
          <Button type="button" variant="destructive" onClick={handleDelete}>Verwijderen</Button>
        </p>
      )}
      {deleteError && <p role="alert">{deleteError}</p>}
    </article>
  )
}

export default BlogPostDetail
