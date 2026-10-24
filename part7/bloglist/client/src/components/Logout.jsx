import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useSetUser } from '../stores'

const Logout = () => {
  const navigate = useNavigate()
  const setUser = useSetUser()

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
