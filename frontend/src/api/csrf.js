export async function getCsrfToken() {
  const response = await fetch('/api/security/csrf')

  if (!response.ok) {
    throw new Error('Het beveiligingstoken kon niet worden opgehaald.')
  }

  const data = await response.json()
  return data.token
}
