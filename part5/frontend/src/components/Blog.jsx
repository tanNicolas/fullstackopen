import { useState } from 'react'
import blogService from '../services/blogs'

const Blog = ({ blog, onBlogLiked, user, onBlogDeleted }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleVisibility = () => {
    setIsExpanded(!isExpanded)
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }
  return (
    <div style={blogStyle}>
      {blog.title} - {blog.author}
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
          Likes {blog.likes}
          <button onClick={() => onBlogLiked(blog)}>like</button>
        </div>
      )}
      {isExpanded && <div>{blog.user.name}</div>}
      {isExpanded && blog.user.username === user.username && (
        <button onClick={() => onBlogDeleted(blog)}>remove</button>
      )}
    </div>
  )
}

export default Blog
