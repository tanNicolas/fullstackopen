import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createAnecdote } from '../services/anecdotes'
import { useContext } from 'react'
import NotificationContext from '../contexts/NotificationContext'
import { useNotification } from '../hooks/useNotification'

const AnecdoteForm = ({ addAnecdote }) => {
  const { showNotification } = useNotification()

  const onCreate = event => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    // newAnecdoteMutation.mutate({ content, votes: 0 })
    addAnecdote(content)
    showNotification(`'${content}' added`)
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
