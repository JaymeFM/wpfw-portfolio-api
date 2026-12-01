import { Link } from 'react-router'

function BlogPostCard({ blogPost }) {
  return (
    <article>
      <h2>
        <Link to={`/blog/${blogPost.id}`}>{blogPost.title}</Link>
      </h2>
      <p>{blogPost.publishedAt}</p>
    </article>
  )
}

export default BlogPostCard
