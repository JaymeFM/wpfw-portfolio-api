import { useEffect, useState } from 'react'
import { getBlogPosts } from '../api/blogPosts.js'
import BlogPostCard from '../components/BlogPostCard.jsx'

function BlogPostList() {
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

      {loading && <p>Blogposts laden...</p>}
      {errorMessage && <p>{errorMessage}</p>}
      {!loading && !errorMessage && blogPosts.length === 0 && <p>Er zijn nog geen blogposts.</p>}

      <ul>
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
