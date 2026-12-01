import { Link } from 'react-router'

function Navigation({ user, onLogout }) {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projecten</Link></li>
        <li><Link to="/blog">Blog</Link></li>
      </ul>

      {user ? (
        <p>
          Ingelogd als {user.email} ({user.roles.join(', ')})
          <button type="button" onClick={onLogout}>Uitloggen</button>
        </p>
      ) : (
        <ul>
          <li><Link to="/login">Inloggen</Link></li>
          <li><Link to="/register">Registreren</Link></li>
        </ul>
      )}
    </nav>
  )
}

export default Navigation
