import { useEffect, useState } from 'react'
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import '../index.css'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Logout from './components/Logout'
import Toast from './components/Toast'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [toast, setToast] = useState({ message: null, type: null })

  const toastDuration = 3500
  const showToast = (message, type) => {
    setToast({ message, type })
    setTimeout(() => {
      setToast({ message: null, type: null })
    }, toastDuration)
  }

  useEffect(() => {
    blogService.getAll().then(blogs => setBlogs(blogs))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogsAppUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async event => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogsAppUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
    } catch {
      showToast('Wrong credentials', 'error-message')
    }
  }

  const handleLogout = event => {
    event.preventDefault()
    console.log('Logging out')
    window.localStorage.removeItem('loggedBlogsAppUser')
    setUser(null)
  }

  const handleLike = async likedBlog => {
    let updatedBlog = {
      ...likedBlog,
      user: likedBlog.user.id,
      likes: likedBlog.likes + 1
    }
    const response = await blogService.updateBlog(updatedBlog)
    response.user = likedBlog.user
    // in the db blog.user is just a mongoid -> eg. 6ab7ebdd10756d4ef4de17a0
    // in the Blog component we are showing blog.user.name that breaks
    // line 69 is because likedBlog was already wellformed like this
    // { username: "root", name: "Nicolas Gaete Tan", id: "6ab7ebdd10756d4ef4de17a0" }

    setBlogs(blogs.map(b => (b.id === response.id ? response : b)))
    // "for each blog b: if its id matches the response's id, use the response, otherwise keep the original blog."
  }

  const handleDelete = async blogToDelete => {
    const isConfirmed = window.confirm(
      `Remove Blog ${blogToDelete.title} by ${blogToDelete.author}`
    )
    if (!isConfirmed) return
    try {
      await blogService.deleteBlog(blogToDelete.id)
      setBlogs(blogs.filter(b => b.id !== blogToDelete.id))
    } catch {
      showToast("Couldn't delete blog")
    }
  }

  const handleBlogCreated = createdBlog => {
    // Complete the user info before updating blogs state
    // in the same way as in lines 70-73
    createdBlog.user = {
      username: user.username,
      name: user.name,
      id: createdBlog.user
    }
    setBlogs(blogs.concat(createdBlog))
    showToast(
      `Blog added: ${createdBlog.title} by ${createdBlog.author}`,
      'notification'
    )
  }

  const padding = {
    padding: 5
  }

  // if (user === null) {
  //   return (
  //     <div>
  //       <h2>Log in to Blogs App</h2>
  //       <Toast toast={toast} />
  //       <LoginForm
  //         username={username}
  //         setUsername={setUsername}
  //         password={password}
  //         setPassword={setPassword}
  //         loginService={loginService}
  //         handleLogin={handleLogin}
  //       />
  //     </div>
  //   )
  // }

  return (
    <Router>
      <div>
        <Link style={padding} to="/">
          Blogs
        </Link>
        <Link style={padding} to="/login">
          Login
        </Link>
      </div>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <h2>Blogs</h2>
              <Toast toast={toast} />
              {user && (
                <div>
                  {user.name} is logged in
                  <Logout onClick={handleLogout} />
                </div>
              )}
              <Togglable buttonLabel="Create New Blog">
                <h2>Create New Blog</h2>
                <BlogForm
                  showToast={showToast}
                  onBlogCreated={handleBlogCreated}
                />
              </Togglable>
              <br />
              <div>
                {blogs
                  .sort((a, b) => b.likes - a.likes)
                  .map(blog => (
                    <Blog
                      key={blog.id}
                      blog={blog}
                      onBlogLiked={handleLike}
                      user={user}
                      onBlogDeleted={handleDelete}
                    />
                  ))}
              </div>
            </div>
          }
        />
        <Route
          path="/login"
          element={
            <div>
              <h2>Log in to Application</h2>
              <Toast toast={toast} />
              <LoginForm
                username={username}
                setUsername={setUsername}
                password={password}
                setPassword={setPassword}
                loginService={loginService}
                handleLogin={handleLogin}
              />
            </div>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
