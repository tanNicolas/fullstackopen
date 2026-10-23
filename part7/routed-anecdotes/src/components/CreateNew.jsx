import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useField, useAnecdotes } from '../hooks/index'

const CreateNew = () => {
  const navigate = useNavigate()
  const content = useField('content', 'text')
  const author = useField('author', 'text')
  const info = useField('info', 'text`')
  const { addNewAnecdote } = useAnecdotes()

  const handleSubmit = e => {
    e.preventDefault()
    addNewAnecdote({
      content: content.inputProps.value,
      author: author.inputProps.value,
      info: info.inputProps.value,
      votes: 0
    })
    navigate('/')
  }

  const handleReset = () => {
    content.reset()
    author.reset()
    info.reset()
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input {...content.inputProps} />
        </div>
        <div>
          author
          <input {...author.inputProps} />
        </div>
        <div>
          url for more info
          <input {...info.inputProps} />
        </div>
        <button type="submit">create</button>
        <button type="reset" onClick={handleReset}>
          reset
        </button>
      </form>
    </div>
  )
}

export default CreateNew
