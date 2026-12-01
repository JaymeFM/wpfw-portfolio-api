import { useParams } from 'react-router'

function ProjectDetail() {
  const { id } = useParams()

  return <h1>Project {id}</h1>
}

export default ProjectDetail
