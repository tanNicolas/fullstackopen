import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useAnecdote } from './hooks/useAnecdotes'
import { useContext } from 'react'
import NotificationContext from './contexts/NotificationContext'
import { useNotification } from './hooks/useNotification'

const App = () => {
  const { showNotification } = useNotification()
  const { anecdotes, isPending, isError, voteAnecdote, addAnecdote } =
    useAnecdote()

  if (isPending) {
    return <div>Loading data ...</div>
  }

  if (isError) {
    return <div>anecdote service not available due to problems in server</div>
  }

  return (
    <div>
      <h3>Anecdote app</h3>
      <Notification />
      <AnecdoteForm addAnecdote={addAnecdote} />

      {anecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button
              onClick={() => {
                voteAnecdote(anecdote)
                // showNotification(`anecdote '${anecdote.content}' voted`)
              }}
            >
              vote
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App
