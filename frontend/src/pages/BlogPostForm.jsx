import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { createBlogPost, getBlogPost, updateBlogPost } from '../api/blogPosts.js'
import { Button } from '../components/ui/button.jsx'
import { Input } from '../components/ui/input.jsx'
import { Label } from '../components/ui/label.jsx'
import { Textarea } from '../components/ui/textarea.jsx'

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
          <Label htmlFor="title">Titel</Label>
          <Input id="title" value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>

        <div>
          <Label htmlFor="content">Inhoud</Label>
          <Textarea id="content" value={content} onChange={(event) => setContent(event.target.value)} />
        </div>

        <div>
          <Label htmlFor="publishedAt">Publicatiedatum</Label>
          <Input id="publishedAt" type="datetime-local" value={publishedAt} onChange={(event) => setPublishedAt(event.target.value)} />
        </div>

        <Button type="submit">Opslaan</Button>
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
