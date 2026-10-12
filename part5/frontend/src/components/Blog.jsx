import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Box, Button } from '@mui/material'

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
    marginBottom: 10,
    borderRadius: 5,
    marginTop: 10
  }
  return (
    <Box
      className="blog"
      style={blogStyle}
      sx={{
        boxShadow: 4,
        bgcolor: 'background.paper'
      }}
    >
      <h2>
        <span className="title">{blog.title}</span>
      </h2>
      <div>
        <h3>
          by <span className="author">{blog.author}</span>
        </h3>
      </div>
      {isExpanded && (
        <div>
          <span>
            <a href={blog.url} target="_blank">
              {blog.url}
            </a>
          </span>
        </div>
      )}
      {isExpanded && (
        <div>
          Likes <span className="likes-count">{blog.likes}</span>
          {user && (
            <Button
              variant="outlined"
              size="small"
              style={{ marginLeft: 10 }}
              onClick={() => onBlogLiked(blog)}
            >
              like
            </Button>
          )}
        </div>
      )}
      {isExpanded && <div>Added by {blog.user.name}</div>}
      {isExpanded && user && blog.user.username === user.username && (
        <Button
          variant="outlined"
          color="error"
          onClick={() => onBlogDeleted(blog)}
        >
          remove
        </Button>
      )}
    </Box>
  )
}

export default Blog
