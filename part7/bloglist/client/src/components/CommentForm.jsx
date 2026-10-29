import blogService from '../services/blogs'
import { useSetBlogs, useBlogs } from '../stores'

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
      <input type="text" placeholder="add a comment" name="text" required />
      <input type="submit" value="ADD COMMENT" />
    </form>
  )
}

export default CommentForm
