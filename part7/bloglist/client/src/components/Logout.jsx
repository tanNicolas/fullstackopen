import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'

const Logout = ({ setUser }) => {
  const navigate = useNavigate()

  const handleLogout = event => {
    event.preventDefault()
    console.log('Logging out')
    window.localStorage.removeItem('loggedBlogsAppUser')
    setUser(null)
    navigate('/')
  }

  return (
    <Button color="inherit" onClick={handleLogout}>
      Logout
    </Button>
  )
}

export default Logout
