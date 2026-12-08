import { getCsrfToken } from './csrf.js'

export async function register(email, password) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': await getCsrfToken() },
    body: JSON.stringify({ email, password }),
  })

  if (response.status === 400) {
    const errors = await response.json()
    throw new Error(errors.map((error) => error.description).join(' '))
  }

  if (!response.ok) {
    throw new Error('Registreren is mislukt.')
  }
}

export async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': await getCsrfToken() },
    body: JSON.stringify({ email, password }),
  })

  if (response.status === 401) {
    throw new Error('E-mail of wachtwoord klopt niet.')
  }

  if (!response.ok) {
    throw new Error('Inloggen is mislukt.')
  }
}

export async function logout() {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { 'X-CSRF-TOKEN': await getCsrfToken() },
  })

  if (!response.ok) {
    throw new Error('Uitloggen is mislukt.')
  }
}

export async function getMe() {
  const response = await fetch('/api/auth/me')

  if (response.status === 401) {
    return null
  }

  if (!response.ok) {
    throw new Error('De gebruiker kon niet worden opgehaald.')
  }

  return response.json()
}
