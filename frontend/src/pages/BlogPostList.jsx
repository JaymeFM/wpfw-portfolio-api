import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getBlogPosts } from '../api/blogPosts.js'
import BlogPostCard from '../components/BlogPostCard.jsx'
import { Button } from '../components/ui/button.jsx'

function BlogPostList({ canEdit }) {
  const [blogPosts, setBlogPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    getBlogPosts()
      .then((data) => setBlogPosts(data))
      .catch((error) => setErrorMessage(error.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h1>Blog</h1>
      {canEdit && (
        <Button asChild>
          <Link to="/blog/new">Nieuwe blogpost</Link>
        </Button>
      )}

      {loading && <p role="status">Blogposts laden...</p>}
      {errorMessage && <p role="alert">{errorMessage}</p>}
      {!loading && !errorMessage && blogPosts.length === 0 && <p role="status">Er zijn nog geen blogposts.</p>}

      <ul className="blog-list">
        {blogPosts.map((blogPost) => (
          <li key={blogPost.id}>
            <BlogPostCard blogPost={blogPost} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default BlogPostList
