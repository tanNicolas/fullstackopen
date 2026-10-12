import { useState } from 'react'
import blogService from '../services/blogs'
import { Button, TextField } from '@mui/material'

const BlogForm = ({ showToast, onBlogCreated }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = async event => {
    event.preventDefault()
    try {
      const createdBlog = await blogService.create({ title, author, url })
      onBlogCreated(createdBlog)
      setTitle('')
      setAuthor('')
      setUrl('')
    } catch {
      showToast("Couldn't add Blog", 'error-message')
    }
  }

  return (
    <>
      <h2>Create New Blog</h2>
      <form onSubmit={addBlog}>
        <div>
          <TextField
            sx={{ width: '500px' }}
            size="small"
            label="title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            required
            style={{ marginTop: 10 }}
          />
        </div>

        <div>
          <TextField
            sx={{ width: '500px' }}
            size="small"
            label="author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            style={{ marginTop: 10 }}
          />
        </div>

        <div>
          <TextField
            sx={{ width: '500px' }}
            size="small"
            label="url"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            required
            style={{ marginTop: 10 }}
          />
        </div>

        <div>
          <Button type="submit" variant="contained" style={{ marginTop: 20 }}>
            Create
          </Button>
        </div>
      </form>
    </>
  )
}

export default BlogForm
