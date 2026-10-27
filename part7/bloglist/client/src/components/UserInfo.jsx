import { useEffect, useState } from 'react'
import userService from '../services/users'
import { useParams } from 'react-router-dom'

const UserInfo = ({}) => {
  const [userProfile, setUserProfile] = useState(null)
  const { id } = useParams()
  useEffect(() => {
    userService
      .getOne(id)
      .then(user => setUserProfile(user))
      .catch(setUserProfile(false))
  }, [id])

  if (userProfile === null) return <h2>Loading ...</h2>

  if (userProfile === false) return <h2>No user found</h2>

  return (
    <>
      <h2>{userProfile.name}</h2>
      {userProfile.blogs.length > 0 && (
        <>
          <h3>added blogs</h3>
          <ul>
            {userProfile.blogs.map(blog => (
              <li key={blog.id}>{blog.title}</li>
            ))}
          </ul>
        </>
      )}
      {userProfile.blogs.length === 0 && <div>No blogs created yet</div>}
    </>
  )
}

export default UserInfo
