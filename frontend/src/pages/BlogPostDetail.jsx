import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getBlogPost } from '../api/blogPosts.js'

function BlogPostDetail() {
  const { id } = useParams()
  const [blogPost, setBlogPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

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

  if (loading) {
    return <p>Blogpost laden...</p>
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>
  }

  if (blogPost === null) {
    return <p>Deze blogpost bestaat niet.</p>
  }

  return (
    <article>
      <h1>{blogPost.title}</h1>
      <p>Gepubliceerd: {new Date(blogPost.publishedAt).toLocaleDateString('nl-NL')}</p>
      <p>{blogPost.content}</p>
    </article>
  )
}

export default BlogPostDetail
