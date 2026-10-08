import { useNavigate } from 'react-router-dom'

const Logout = ({ setUser }) => {
  const navigate = useNavigate()

  const handleLogout = event => {
    event.preventDefault()
    console.log('Logging out')
    window.localStorage.removeItem('loggedBlogsAppUser')
    setUser(null)
    navigate('/')
  }

  return <button onClick={handleLogout}>Logout</button>
}

export default Logout
