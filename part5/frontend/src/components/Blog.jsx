import { useState } from 'react'
import blogService from '../services/blogs'

const Blog = ({ blog }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleVisibility = () => {
    setIsExpanded(!isExpanded)
    // console.log(blog)
  }

  const likeBlog = async () => {
    const updatedBlog = {
      ...blog,
      user: blog.user.id,
      likes: blog.likes + 1
    }
    const response = await blogService.updateLikes(updatedBlog)
    console.log(response)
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
          <button onClick={likeBlog}>like</button>
        </div>
      )}
      {isExpanded && <div>{blog.user.name}</div>}
    </div>
  )
}

export default Blog
