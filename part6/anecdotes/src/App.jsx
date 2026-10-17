import { useEffect } from 'react'
import { useAnecdotes, useAnecdotesActions } from './stores/anecdote'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification'
import { useNotificationActions } from './stores/notification'

const App = () => {
  const anecdotes = useAnecdotes()

  const { initialize } = useAnecdotesActions()

  const { show } = useNotificationActions()

  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <div>
      <Notification />
      <button onClick={() => show('Works')}>Test</button>
      <Filter />
      <h2>Anecdotes</h2>
      <AnecdoteList anecdotes={anecdotes} />
      <AnecdoteForm />
    </div>
  )
}

export default App
