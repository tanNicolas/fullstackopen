import { useState } from 'react'
import { useParams } from 'react-router-dom'

const Blog = ({ blog, onBlogLiked, user, onBlogDeleted }) => {
  const [isExpanded, setIsExpanded] = useState(true)

  const toggleVisibility = () => {
    setIsExpanded(!isExpanded)
  }

  // const id = useParams().id
  // const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return null
  }

  const blogStyle = {
    padding: 10,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    marginTop: 5
  }
  return (
    <div className="blog" style={blogStyle}>
      <span className="title">{blog.title}</span> -{' '}
      <span className="author">{blog.author}</span>
      <button onClick={toggleVisibility}>{isExpanded ? 'hide' : 'view'}</button>
      {isExpanded && (
        <div>
          <a href={blog.url} target="_blank">
            {blog.url}
          </a>
        </div>
      )}
      {isExpanded && (
        <div>
          Likes <span className="likes-count">{blog.likes}</span>
          {user && <button onClick={() => onBlogLiked(blog)}>like</button>}
        </div>
      )}
      {isExpanded && <div>Added by {blog.user.name}</div>}
      {isExpanded && user && blog.user.username === user.username && (
        <button onClick={() => onBlogDeleted(blog)}>remove</button>
      )}
    </div>
  )
}

export default Blog
