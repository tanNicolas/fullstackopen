import { useState, useEffect } from 'react'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Filter from './components/Filter'
import entryService from './services/entries'
import toTitleCase from './helpers/helpers'

const App = () => {
  const [entries, setEntries] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const addEntry = (event) => {
    event.preventDefault()
    const entryExisting = entries.find(entry => toTitleCase(entry.name) === toTitleCase(newName))
    if (entryExisting) {
      if (entryExisting.number.trim() === newNumber.trim()) {
        alert(`${toTitleCase(newName)} is already added to the phonebook`)
        return
      }
      updateNumber(entryExisting.id, toTitleCase(newName), newNumber.trim())
      return
    }
    const entryToBeAdded = {
      name: toTitleCase(newName),
      number: newNumber
    }

    entryService.
      create(entryToBeAdded)
      .then(newEntry => {
        setEntries(entries.concat(newEntry))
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
    entryService
      .getAll()
      .then(allEntries => {
        setEntries(allEntries)
      })
  }

  useEffect(hookEntries, [])

  const filteredEntries = Boolean(filter)
    ? entries.filter(entry => String(entry.name).toLowerCase().includes(filter.toLowerCase()))
    : entries

  const deleteEntry = (id, name) => {
    console.log(`Trying to delete entry id ${id} whose name is ${name}`)
    const confirmDeletion = window.confirm(`Do you really want to delete ${name}`)
    if (confirmDeletion) {
      entryService
        .deleteEntry(id)
        .then(() => {
          setEntries(entries.filter(entry => entry.id !== id))
        })
    }
  }

  const updateNumber = (id, name, number) => {
    console.log(`Trying to update number ${id}, ${name}, ${number}`)
    const confirmUpdate = window.confirm(`${name} is already added to the phonebook,
      replace the older number with a new one?`)
    if (confirmUpdate)
      entryService
        .updateNumber(id, name, number)
        .then((updatedEntry) => {
          setEntries(entries.map(entry => entry.id === id ? updatedEntry : entry))
        })
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter {...{ filter, handleFilterChange }} />
      <h3>Add New</h3>
      <PersonForm {...{ addEntry, newName, handleNameChange, newNumber, handleNumberChange }} />
      <h3>Numbers</h3>
      <Persons {...{ filteredEntries, deleteEntry }} />
    </div>
  )
}

export default App