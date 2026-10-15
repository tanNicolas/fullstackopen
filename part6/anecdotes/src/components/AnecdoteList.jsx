import { useAnecdotesActions } from '../store'

const AnecdoteList = ({ anecdotes }) => {
  const { vote } = useAnecdotesActions()

  return anecdotes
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
