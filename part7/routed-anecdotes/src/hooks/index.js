import { useState, useEffect } from 'react'
import anecdotesService from '../services/anecdotes'

export const useField = (name, type) => {
  const [value, setValue] = useState('')

  const onChange = event => {
    setValue(event.target.value)
  }

  const reset = () => {
    setValue('')
  }

  return {
    inputProps: { name, type, value, onChange },
    reset
  }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  const addNewAnecdote = async anecdote => {
    const response = await anecdotesService.createNew(anecdote)
    setAnecdotes(anecdotes.concat(response))
  }

  const deleteAnecdote = async id => {
    const response = await anecdotesService.deleteAnecdote(id)
    setAnecdotes(anecdotes.filter(a => a.id !== response.id))
  }

  useEffect(() => {
    // with promises
    // anecdotesService.getAll().then(data => setAnecdotes(data))

    // with async await one needs to define and call the async function
    // can't be used directly as useEffect(async () => {
    // because that returns a Promise
    async function fetchData() {
      const response = await anecdotesService.getAll()
      setAnecdotes(response)
    }
    fetchData()
  }, [])

  return { anecdotes, setAnecdotes, addNewAnecdote, deleteAnecdote }
}
