import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useSetUser } from '../stores'
import persistentUserService from '../services/persistentUser'

const Logout = () => {
  const navigate = useNavigate()
  const setUser = useSetUser()

  const handleLogout = event => {
    event.preventDefault()
    console.log('Logging out')
    persistentUserService.removeUser()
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
