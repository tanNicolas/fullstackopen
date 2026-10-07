import { useState } from 'react'

const Blog = ({ blog, onBlogLiked, user, onBlogDeleted }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleVisibility = () => {
    setIsExpanded(!isExpanded)
  }

  const blogStyle = {
    padding: 10,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5
  }
  return (
    <div className='blog' style={blogStyle}>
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
          Likes <span className="likes-count">{blog.likes}</span>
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
