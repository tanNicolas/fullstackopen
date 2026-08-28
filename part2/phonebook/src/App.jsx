import { useState } from 'react'
import Entry from './components/Entry'

const App = () => {
  const [entries, setEntries] = useState([
    { name: 'Arto Hellas' }
  ])
  const [newEntry, setNewEntry] = useState('')



  const addEntry = (event) => {
    event.preventDefault()
    const entryToBeAdded = {
      name: newEntry
    }
    setEntries(entries.concat(entryToBeAdded))
  }

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewEntry(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addEntry}>
        <div>
          name: <input value={newEntry} onChange={handleNameChange} />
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