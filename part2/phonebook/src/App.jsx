import { useEffect, useState } from 'react'
import Filter from './components/Filter'
import Notification from './components/Notification'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import toTitleCase from './helpers/helpers'
import './index.css'
import entryService from './services/entries'
import ErrorMessage from './components/ErrorMessage'

const App = () => {
  const [entries, setEntries] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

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
        setNotificationMessage(`${entryToBeAdded.name} number was successfully added`)
        setTimeout(() => { setNotificationMessage(null) }, 3000)
      })
      .catch(error => {
        setErrorMessage(error.response.data.error)
        setTimeout(() => { setErrorMessage(null) }, 3000)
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
    const confirmUpdate = window.confirm(`${name} is already added to the phonebook, replace the older number with a new one?`)
    if (confirmUpdate)
      entryService
        .updateNumber(id, name, number)
        .then((updatedEntry) => {
          setEntries(entries.map(entry => entry.id === id ? updatedEntry : entry))
          setNotificationMessage(`${name}'s number was successfully updated`)

          setTimeout(() => { setNotificationMessage(null) }, 3000)
        })
        .catch(error => {
          // setEntries(entries.filter(entry => entry.id !== id))
          // setErrorMessage(`Entry for ${name} has already been removed from server`)
          setErrorMessage(error.response.data.error)
          setTimeout(() => { setErrorMessage(null) }, 3000)
        })
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notificationMessage} />
      <ErrorMessage message={errorMessage} />
      <Filter {...{ filter, handleFilterChange }} />
      <h3>Add New</h3>
      <PersonForm {...{ addEntry, newName, handleNameChange, newNumber, handleNumberChange }} />
      <h3>Numbers</h3>
      <Persons {...{ filteredEntries, deleteEntry }} />
    </div>
  )
}

export default App