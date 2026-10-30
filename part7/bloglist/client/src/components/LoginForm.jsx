import { Button, TextField } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import blogService from '../services/blogs'
import loginService from '../services/login'
import { useSetUser } from '../stores'
import persistentUserService from '../services/persistentUser'

const LoginForm = ({
  username,
  setUsername,
  password,
  setPassword,
  showToast
}) => {
  const navigate = useNavigate()
  const setUser = useSetUser()

  const handleLogin = async event => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })
      persistentUserService.saveUser(user)
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      showToast('Wrong credentials', 'error')
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <div>
        <TextField
          label="Username"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
          variant="standard"
          required
        />
      </div>
      <div>
        <TextField
          label="Password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
          variant="standard"
          type="password"
          required
        />
      </div>
      <div>
        <Button type="submit" variant="contained" style={{ marginTop: 20 }}>
          Login
        </Button>
      </div>
    </form>
  )
}

export default LoginForm
