import { Link } from 'react-router'
import { Card, CardDescription, CardHeader, CardTitle } from './ui/card.jsx'

function BlogPostCard({ blogPost }) {
  return (
    <article>
      <Link to={`/blog/${blogPost.id}`}>
        <Card>
          <CardHeader>
            <CardTitle>
              <h2>{blogPost.title}</h2>
            </CardTitle>
            <CardDescription>{new Date(blogPost.publishedAt).toLocaleDateString('nl-NL')}</CardDescription>
          </CardHeader>
        </Card>
      </Link>
    </article>
  )
}

export default BlogPostCard
