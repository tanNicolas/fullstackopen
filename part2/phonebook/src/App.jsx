import { useState } from 'react'
import Entry from './components/Entry'

const App = () => {
  const [entries, setEntries] = useState([
    { name: 'Arto Hellas', number: '040-1234567' }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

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

  return (
    <div>
      <h2>Phonebook</h2>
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
        {entries.map(
          entry => <Entry key={entry.name} entry={entry} />
        )}
      </ul>
    </div>
  )
}

export default App