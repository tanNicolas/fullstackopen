import { useState } from 'react'
import blogService from '../services/blogs'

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
          <label>
            title
            <input
              type="text"
              value={title}
              onChange={({ target }) => setTitle(target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            author
            <input
              type="text"
              value={author}
              onChange={({ target }) => setAuthor(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            url
            <input
              type="url"
              value={url}
              onChange={({ target }) => setUrl(target.value)}
              required
            />
          </label>
        </div>
        <button type="submit">Create</button>
      </form>
    </>
  )
}

export default BlogForm
