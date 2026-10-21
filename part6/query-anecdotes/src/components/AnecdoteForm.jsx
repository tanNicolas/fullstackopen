import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createAnecdote } from '../services/anecdotes'

const AnecdoteForm = ({ addAnecdote }) => {
  const onCreate = event => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    // newAnecdoteMutation.mutate({ content, votes: 0 })
    addAnecdote(content)
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" required minLength={5} />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
