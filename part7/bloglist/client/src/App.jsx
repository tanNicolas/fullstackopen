import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography
} from '@mui/material'
import { useEffect, useState } from 'react'
import {
  Link,
  Route,
  BrowserRouter as Router,
  Routes,
  useMatch,
  useNavigate
} from 'react-router-dom'
import '../index.css'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import ErrorBoundary from './components/ErrorBoundary'
import LoginForm from './components/LoginForm'
import Logout from './components/Logout'
import NotFoundError from './components/NotFoundError'
import Toast from './components/Toast'
import blogService from './services/blogs'
import {
  useBlogs,
  useSetBlogs,
  useSetUser,
  useShowNotification,
  useUser
} from './stores'
import UsersList from './components/UsersList'
import userService from './services/users'
import UserInfo from './components/UserInfo'
import { Navigate } from 'react-router-dom'
import persistentUserService from './services/persistentUser'

const App = () => {
  const blogs = useBlogs()
  const setBlogs = useSetBlogs()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const user = useUser()
  const setUser = useSetUser()

  const showToast = useShowNotification()

  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs => setBlogs(blogs))
  }, [setBlogs])

  useEffect(() => {
    const loggedUserJSON = persistentUserService.getUser()
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [setUser])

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
      navigate('/')
    } catch {
      showToast("Couldn't delete blog", 'error')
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
      'success'
    )
    navigate('/')
  }

  const padding = {
    padding: 5
  }

  const match = useMatch('/blogs/:id')
  const blog = match ? blogs.find(blog => blog.id === match.params.id) : null

  const profileMatch = useMatch('/users/:id')

  return (
    <Container>
      <AppBar position="static" style={{ borderRadius: 5 }}>
        <Toolbar>
          <Typography variant="h5">Blogs App</Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" component={Link} style={padding} to="/">
            blogs
          </Button>
          <Button color="inherit" component={Link} style={padding} to="/users">
            users
          </Button>
          {!user && (
            <Button
              color="inherit"
              component={Link}
              style={padding}
              to="/login"
            >
              login
            </Button>
          )}
          {user && (
            <Button
              color="inherit"
              component={Link}
              style={padding}
              to="/new-blog"
            >
              new blog
            </Button>
          )}
          {user && (
            <Button color="inherit" component={Logout} style={padding}></Button>
          )}
        </Toolbar>
      </AppBar>
      <ErrorBoundary>
        <Routes>
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blog={blog}
                onBlogLiked={handleLike}
                onBlogDeleted={handleDelete}
              />
            }
          />
          <Route
            path="/"
            element={
              <div>
                <h2>blogs</h2>
                <Toast />
                {user && <div>{user.name} is logged in</div>}
                <ul>
                  {blogs
                    .toSorted((a, b) => b.likes - a.likes)
                    .map(blog => (
                      <li key={blog.id}>
                        <Link to={`/blogs/${blog.id}`}>
                          {blog.title} by {blog.author}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            }
          />
          <Route
            path="/login"
            element={
              <div>
                <h2>Log in to Application</h2>
                <Toast />
                <LoginForm
                  username={username}
                  setUsername={setUsername}
                  password={password}
                  setPassword={setPassword}
                  showToast={showToast}
                />
              </div>
            }
          />
          <Route
            path="/new-blog"
            element={
              user ? (
                <BlogForm
                  showToast={showToast}
                  onBlogCreated={handleBlogCreated}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="/users/:id" element={<UserInfo />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="*" element={<NotFoundError />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
