import { Link } from 'react-router'

function BlogPostCard({ blogPost }) {
  return (
    <article>
      <h2>
        <Link to={`/blog/${blogPost.id}`}>{blogPost.title}</Link>
      </h2>
      <p>{new Date(blogPost.publishedAt).toLocaleDateString('nl-NL')}</p>
    </article>
  )
}

export default BlogPostCard
