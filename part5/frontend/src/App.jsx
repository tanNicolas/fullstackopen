import { useEffect, useState } from 'react'
import '../index.css'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Logout from './components/Logout'
import blogService from './services/blogs'
import loginService from './services/login'
import Toast from './components/Toast'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [toast, setToast] = useState({ message: null, type: null })
  const [blogFormVisible, setBlogFormVisible] = useState(false)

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

  const handleBlogCreation = async event => {
    event.preventDefault()
    console.log('Blog creation')
    const blogData = { title, author, url }
    try {
      const createdBlog = await blogService.create(blogData)
      setBlogs(blogs.concat(createdBlog))
      showToast(
        `Blog added: ${createdBlog.title} by ${createdBlog.author}`,
        'notification'
      )
    } catch {
      showToast("Couldn't add Blog", 'error-message')
    }
  }

  const blogForm = () => {
    const hideWhenVisible = { display: blogFormVisible ? 'none' : '' }
    const showWhenVisible = { display: blogFormVisible ? '' : 'none' }
    return (
      <>
        <div style={hideWhenVisible}>
          <button onClick={() => setBlogFormVisible(true)}>
            Create New Blog
          </button>
        </div>
        <div style={showWhenVisible}>
          <h2>Create New Blog</h2>
          <BlogForm
            title={title}
            setTitle={setTitle}
            author={author}
            setAuthor={setAuthor}
            url={url}
            setUrl={setUrl}
            handleBlogCreation={handleBlogCreation}
          />
          <button onClick={() => setBlogFormVisible(false)}>Cancel</button>
        </div>
      </>
    )
  }

  if (user === null) {
    return (
      <div>
        <h2>Log in to Blogs App</h2>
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
    )
  }

  return (
    <div>
      <h2>Blogs</h2>
      <div>{user.name} is logged in</div>
      <Logout onClick={handleLogout} />
      <Toast toast={toast} />
      <br></br>
      {blogForm()}
      <br></br>
      {blogs.map(blog => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  )
}

export default App
