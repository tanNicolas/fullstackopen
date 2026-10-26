import { useEffect } from 'react'
import { useUsers, useSetUsers } from '../stores'
import userService from '../services/users'

const UsersList = () => {
  const users = useUsers()
  const setUsers = useSetUsers()

  useEffect(() => {
    userService.getAll().then(users => setUsers(users))
  }, [])

  return (
    <>
      <h2>Users</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Blogs created</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default UsersList
