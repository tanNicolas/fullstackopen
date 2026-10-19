import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act, render } from '@testing-library/react'
import AnecdoteList from '../components/AnecdoteList'

vi.mock('../services/anecdotes', () => ({
  default: {
    getAll: vi.fn()
  }
}))

import anecdotesService from '../services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdotesActions } from './anecdote'

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: false })
  vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
  it('initialize loads anecdotes from service', async () => {
    const mockAnecdotes = [
      {
        content: 'FSO is cool!',
        id: '1',
        votes: 100
      },
      {
        content: 'I still like to write code by hand',
        id: '2',
        votes: 200
      }
    ]
    anecdotesService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())

    expect(anecdotesResult.current).toEqual(
      mockAnecdotes.toSorted((a, b) => b.votes - a.votes)
    )
  })
})
