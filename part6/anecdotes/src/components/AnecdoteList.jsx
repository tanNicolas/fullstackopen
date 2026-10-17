import { useAnecdotesActions, useFilter } from '../../stores/anecdote'

const AnecdoteList = ({ anecdotes }) => {
  const { vote } = useAnecdotesActions()
  const filter = useFilter()

  const anecdotesToShow = filter
    ? anecdotes.filter(anecdote => anecdote.content.includes(filter))
    : anecdotes

  return anecdotesToShow
    .toSorted((a, b) => b.votes - a.votes)
    .map(anecdote => (
      <div key={anecdote.id}>
        <div>{anecdote.content}</div>
        <div>
          has {anecdote.votes}
          <button onClick={() => vote(anecdote.id)}>vote</button>
        </div>
      </div>
    ))
}

export default AnecdoteList
