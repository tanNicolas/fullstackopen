import { useAnecdotesActions } from '../../stores/anecdote'

const AnecdoteForm = () => {
  const { add } = useAnecdotesActions()

  const addAnecdote = e => {
    e.preventDefault()
    const anecdote = e.target.anecdote.value
    add(anecdote)
    e.target.reset()
  }

  return (
    <>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdote" data-testid="new" />
        </div>
        <button>create</button>
      </form>
    </>
  )
}

export default AnecdoteForm
