import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import { getMe, logout } from './api/auth.js'
import Navigation from './components/Navigation.jsx'
import Home from './pages/Home.jsx'
import ProjectList from './pages/ProjectList.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import ProjectForm from './pages/ProjectForm.jsx'
import BlogPostList from './pages/BlogPostList.jsx'
import BlogPostDetail from './pages/BlogPostDetail.jsx'
import BlogPostForm from './pages/BlogPostForm.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    getMe()
      .then((data) => setUser(data))
      .catch(() => setUser(null))
  }, [])

  function handleLogout() {
    logout().then(() => setUser(null))
  }

  const canEdit = user !== null && (user.roles.includes('Editor') || user.roles.includes('Admin'))

  return (
    <>
      <header>
        <Navigation user={user} onLogout={handleLogout} />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectList canEdit={canEdit} />} />
          <Route path="/projects/new" element={<ProjectForm />} />
          <Route path="/projects/:id" element={<ProjectDetail canEdit={canEdit} />} />
          <Route path="/projects/:id/edit" element={<ProjectForm />} />
          <Route path="/blog" element={<BlogPostList canEdit={canEdit} />} />
          <Route path="/blog/new" element={<BlogPostForm />} />
          <Route path="/blog/:id" element={<BlogPostDetail canEdit={canEdit} />} />
          <Route path="/blog/:id/edit" element={<BlogPostForm />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <p>Portfolio · versie 1</p>
      </footer>
    </>
  )
}

export default App
