import { useState } from 'react'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Filter from './components/Filter'

const App = () => {
  const [entries, setEntries] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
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
    setEntries(entries.concat(entryToBeAdded))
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