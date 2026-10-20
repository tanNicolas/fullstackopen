import {
  useAnecdotesActions,
  useFilter,
  useAnecdotes,
  useFilteredAnecdotes
} from '../stores/anecdote'
import { useNotificationActions } from '../stores/notification'

const AnecdoteList = () => {
  const { vote, remove } = useAnecdotesActions()
  const { show } = useNotificationActions()
  const filter = useFilter()

  const anecdotes = useFilteredAnecdotes()

  const removeAnecdote = async (id, content) => {
    // const confirmDelete = window.confirm(`Remove anecdote "${content}"`)
    // if (!confirmDelete) return
    await remove(id)
  }

  const anecdotesToShow = filter
    ? anecdotes.filter(anecdote => anecdote.content.includes(filter))
    : anecdotes

  return anecdotesToShow
    // .toSorted((a, b) => b.votes - a.votes) <-- move the sorting from the component to the store
    .map(anecdote => (
      <div key={anecdote.id}>
        <div className='anecdote-content'>{anecdote.content}</div>
        <div>
          has {anecdote.votes}
          <button
            onClick={() => {
              vote(anecdote.id)
              show(`you voted '${anecdote.content}'`)
            }}
          >
            vote
          </button>
          {anecdote.votes === 0 ? (
            <button
              onClick={async () =>
                await removeAnecdote(anecdote.id, anecdote.content)
              }
            >
              delete
            </button>
          ) : null}
        </div>
      </div>
    ))
}

export default AnecdoteList
