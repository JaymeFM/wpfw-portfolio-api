import { Link } from 'react-router'

function NotFound() {
  return (
    <>
      <h1>Pagina niet gevonden</h1>
      <p>Deze pagina bestaat niet.</p>
      <Link to="/">Terug naar home</Link>
    </>
  )
}

export default NotFound
