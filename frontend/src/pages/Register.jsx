import { useState } from 'react'
import { Link } from 'react-router'
import { register } from '../api/auth.js'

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
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Wachtwoord</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit">Registreren</button>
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
