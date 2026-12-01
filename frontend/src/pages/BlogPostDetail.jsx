import { useParams } from 'react-router'

function BlogPostDetail() {
  const { id } = useParams()

  return <h1>Blogpost {id}</h1>
}

export default BlogPostDetail
