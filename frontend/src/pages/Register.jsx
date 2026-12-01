import { useState } from 'react'
import { Link } from 'react-router'
import { register } from '../api/auth.js'
import { Button } from '../components/ui/button.jsx'
import { Input } from '../components/ui/input.jsx'
import { Label } from '../components/ui/label.jsx'

function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [registered, setRegistered] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setRegistered(false)

    try {
      await register(email, password)
      setRegistered(true)
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  return (
    <>
      <h1>Registreren</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Wachtwoord</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <Button type="submit">Registreren</Button>
      </form>

      {errorMessage && <p role="alert">{errorMessage}</p>}
      {registered && (
        <p role="status">
          Account aangemaakt. <Link to="/login">Log nu in</Link>.
        </p>
      )}
    </>
  )
}

export default Register
