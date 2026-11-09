import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { LOGIN } from '../queries'

const LoginForm = ({ setError, setToken, show, setPage }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [login] = useMutation(LOGIN, {
    onCompleted: data => {
      const token = data.login.value
      setToken(token)
      localStorage.setItem('phonebook-user-token', token)
      setPage('authors')
      setUsername('')
      setPassword('')
    },
    onError: error => {
      setError('login failed')
    }
  })

  const submit = event => {
    event.preventDefault()
    login({ variables: { username, password } })
  }

  if (!show) return null

  return (
    <div>
      <h2>login</h2>
      <form onSubmit={submit}>
        <label>
          username{' '}
          <input
            value={username}
            onChange={({ target }) => setUsername(target.value)}
            required
          />
        </label>
        <label>
          password{' '}
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            required
          />
        </label>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default LoginForm
