import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createAnecdote,
  getAnecdotes,
  updateAnecdote
} from '../services/anecdotes'
import { useNotification } from './useNotification'

export const useAnecdote = () => {
  const { showNotification } = useNotification()
  const queryClient = useQueryClient()

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false
  })

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: updatedAnecdote => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(
        ['anecdotes'],
        anecdotes.map(a => (a.id === updatedAnecdote.id ? updatedAnecdote : a))
      )
      showNotification(`anecdote '${updatedAnecdote.content}' voted`)
    }
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: newAnecdote => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
      showNotification(`anecdote '${newAnecdote.content}' created`)
    },
    onError: () => showNotification('too short anecdote, must have length 5 or more')
  })

  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
    addAnecdote: content => newAnecdoteMutation.mutate({ content, votes: 0 }),
    voteAnecdote: anecdote =>
      updateAnecdoteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })
  }
}
