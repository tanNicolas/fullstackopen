import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act, render, screen } from '@testing-library/react'

vi.mock('../services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    update: vi.fn()
  }
}))

import anecdotesService from '../services/anecdotes'
import useAnecdoteStore, {
  useAnecdotes,
  useAnecdotesActions,
  useFilteredAnecdotes
} from './anecdote'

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

describe('useAnecdoteStore', () => {
  it('returns sorted anecdotes by votes', async () => {
    const mockAnecdotes = [
      { id: '1', content: 'Least voted one', votes: 1 },
      { id: '2', content: 'Most voted one', votes: 10 },
      { id: '3', content: 'Somewhat voted one', votes: 3 }
    ]
    anecdotesService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())

    expect(anecdotesResult.current.map(a => a.votes)).toEqual([10, 3, 1])
  })
})

describe('AnecdoteList', () => {
  it('receives a properly filtered list of anecdotes', () => {
    useAnecdoteStore.setState({
      anecdotes: [
        { id: '1', content: 'Least voted one', votes: 1 },
        { id: '2', content: 'Most voted one', votes: 10 },
        { id: '3', content: 'Somewhat voted one', votes: 3 }
      ],
      filter: 'Least'
    })
    const { result, rerender } = renderHook(() => useFilteredAnecdotes())
    expect(result.current.map(a => a.content)).toEqual(['Least voted one'])

    useAnecdoteStore.setState({ filter: 'Most' })
    rerender()
    expect(result.current.map(a => a.content)).toEqual(['Most voted one'])
  })
})

describe('Voting', () => {
  it.only('increases the number of votes for an anecdote', async () => {
    const mockAnecdotes = [{ id: '1', content: 'Least voted one', votes: 0 }]
    anecdotesService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await result.current.initialize()
    })
    const { result: anecdotesResult } = renderHook(() => useAnecdotes())

    expect(anecdotesResult.current.map(a => a.votes)).toEqual([0])

    anecdotesService.update.mockImplementation(async (id, updated) => updated)
    await act(async () => {
      await result.current.vote('1')
    })

    expect(anecdotesResult.current.map(a => a.votes)).toEqual([1])

    await act(async () => {
      await result.current.vote('1')
    })
    expect(anecdotesResult.current.map(a => a.votes)).toEqual([2])
  })
})
