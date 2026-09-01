import { useState, useEffect } from 'react'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Filter from './components/Filter'
import axios from 'axios'

const App = () => {
  const [entries, setEntries] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const addEntry = (event) => {
    event.preventDefault()
    const isNamePresent = entries.some(entry => entry.name === newName)
    if (isNamePresent) {
      alert(`${newName} is already added to the phonebook`)
      return
    }
    const entryToBeAdded = {
      name: newName,
      number: newNumber
    }

    axios.
      post('http://localhost:3001/persons', entryToBeAdded)
      .then(response => {
        setEntries(entries.concat(response.data))
      })
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  const hookEntries = () => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setEntries(response.data)
      })
  }

  useEffect(hookEntries, [])

  const filteredEntries = Boolean(filter)
    ? entries.filter(entry => String(entry.name).toLowerCase().includes(filter.toLowerCase()))
    : entries

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter {...{ filter, handleFilterChange }} />
      <h3>Add New</h3>
      <PersonForm {...{ addEntry, newName, handleNameChange, newNumber, handleNumberChange }} />
      <h3>Numbers</h3>
      <Persons filteredEntries={filteredEntries} />
    </div>
  )
}

export default App