import { create } from 'zustand'
import anecdotesService from '../services/anecdotes'
import { useShallow } from 'zustand/shallow'

const _anecdotesAtStart = [
  'If it hurts, do it more often',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
]

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: false,
  actions: {
    vote: async id => {
      const anecdote = get().anecdotes.find(a => a.id === id)
      const updatedAnecdote = await anecdotesService.update(id, {
        ...anecdote,
        votes: anecdote.votes + 1
      })
      set(state => ({
        anecdotes: state.anecdotes.map(anecdote =>
          anecdote.id === id ? updatedAnecdote : anecdote
        )
      }))
    },
    add: async anecdote => {
      const addedAnecdote = await anecdotesService.createNew(asObject(anecdote))
      set(state => ({
        anecdotes: state.anecdotes.concat(addedAnecdote)
      }))
    },
    setFilter: value => set(state => ({ filter: value })),
    initialize: async () => {
      const anecdotes = await anecdotesService.getAll()
      set(() => ({ anecdotes }))
    },
    remove: async id => {
      const removedAnecdote = await anecdotesService.deleteAnecdote(id)
      set(state => ({
        anecdotes: state.anecdotes.filter(
          anecdote => anecdote.id !== removedAnecdote.id
        )
      }))
    }
  }
}))

export const useAnecdotes = () =>
  useAnecdoteStore(
    useShallow(state => state.anecdotes.toSorted((a, b) => b.votes - a.votes))
  )

export const useFilteredAnecdotes = () => {
  const anecdotes = useAnecdotes()
  const filter = useFilter()

  return filter ? anecdotes.filter(a => a.content.includes(filter)) : anecdotes
}

export const useAnecdotesActions = () =>
  useAnecdoteStore(state => state.actions)

export const useFilter = () => useAnecdoteStore(state => state.filter)

export default useAnecdoteStore
