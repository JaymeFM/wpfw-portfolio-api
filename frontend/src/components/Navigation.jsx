import { Link } from 'react-router'
import { Button } from './ui/button.jsx'

function Navigation({ user, onLogout }) {
  return (
    <nav>
      <ul>
        <li><Button asChild variant="ghost" size="sm"><Link to="/">Home</Link></Button></li>
        <li><Button asChild variant="ghost" size="sm"><Link to="/projects">Projecten</Link></Button></li>
        <li><Button asChild variant="ghost" size="sm"><Link to="/blog">Blog</Link></Button></li>
      </ul>

      {user ? (
        <p>
          Ingelogd als {user.email} ({user.roles.join(', ')})
          <Button type="button" variant="outline" size="sm" onClick={onLogout}>Uitloggen</Button>
        </p>
      ) : (
        <ul>
          <li><Button asChild variant="ghost" size="sm"><Link to="/login">Inloggen</Link></Button></li>
          <li><Button asChild size="sm"><Link to="/register">Registreren</Link></Button></li>
        </ul>
      )}
    </nav>
  )
}

export default Navigation
