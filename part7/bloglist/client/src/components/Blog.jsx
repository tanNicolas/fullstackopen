import { Box, Button } from '@mui/material'
import { useState } from 'react'
import { useUser } from '../stores'
import CommentForm from './CommentForm'

const Blog = ({ blog, onBlogLiked, onBlogDeleted }) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const user = useUser()

  const _toggleVisibility = () => {
    setIsExpanded(!isExpanded)
  }

  if (!blog) {
    return null
  }

  const blogStyle = {
    padding: 10,
    border: 'solid',
    borderWidth: 1,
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

      <h3>
        <p>
          by <span className="author">{blog.author}</span>
        </p>
      </h3>

      {isExpanded && (
        <p>
          <span>
            <a href={blog.url} target="_blank">
              {blog.url}
            </a>
          </span>
        </p>
      )}
      {isExpanded && (
        <p>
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
        </p>
      )}
      {isExpanded && <p>Added by {blog.user.name}</p>}
      {isExpanded && user && blog.user.username === user.username && (
        <Button
          variant="outlined"
          color="error"
          onClick={() => onBlogDeleted(blog)}
        >
          remove
        </Button>
      )}
      <hr />
      <h3>comments</h3>
      <CommentForm blogId={blog.id}/>
      {blog.comments?.length === 0 && <div>no comments yet</div>}
      {blog.comments.length > 0 && (
        <ul>
          {blog.comments.map(comment => (
            <li key={comment._id}>{comment.text}</li>
          ))}
        </ul>
      )}
    </Box>
  )
}

export default Blog
