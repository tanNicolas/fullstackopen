import blogService from '../services/blogs'
import { useSetBlogs, useBlogs } from '../stores'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'

const CommentForm = ({ blogId }) => {
  const blogs = useBlogs()
  const setBlogs = useSetBlogs()

  const addComment = async event => {
    event.preventDefault()
    const response = await blogService.addComment(
      blogId,
      event.target.text.value
    )
    setBlogs(
      blogs.map(b =>
        b.id === blogId ? { ...b, comments: response.data.comments } : b
      )
    )
    event.target.reset()
  }
  return (
    <form onSubmit={addComment}>
      <TextField
        type="text"
        placeholder="add a comment"
        name="text"
        required
        size="small"
      />
      <Button type="submit" variant="contained" sx={{ mx: 1 }}>
        ADD COMMENT
      </Button>
    </form>
  )
}

export default CommentForm
