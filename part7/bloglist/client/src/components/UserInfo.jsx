const UserInfo = ({ user }) => {
  if (user === null) return <h2>Loading ...</h2>

  if (user === false) return <h2>No user found</h2>

  return (
    <>
      <h2>{user.name}</h2>
      {user.blogs.length > 0 && (
        <>
          <h3>added blogs</h3>
          <ul>
            {user.blogs.map(blog => (
              <li key={blog.id}>{blog.title}</li>
            ))}
          </ul>
        </>
      )}
      {user.blogs.length === 0 && <div>No blogs created yet</div>}
    </>
  )
}

export default UserInfo
