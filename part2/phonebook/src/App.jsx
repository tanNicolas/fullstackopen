import { useState } from 'react'
import Entry from './components/Entry'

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
    ? entries.filter(entry => String(entry.name).toLowerCase().includes(filter))
    : entries

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter shown with <input value={filter} onChange={handleFilterChange} />
      </div>
      <h2>Add New</h2>
      <form onSubmit={addEntry}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNumberChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <ul>
        {filteredEntries.map(
          entry => <Entry key={entry.name} entry={entry} />
        )}
      </ul>
    </div>
  )
}

export default App