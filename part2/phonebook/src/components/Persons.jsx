import Entry from "./Entry"

const Persons = ({ filteredEntries, deleteEntry }) => {
  return (
    <ul>
      {filteredEntries.map(
        entry => <Entry key={entry.name} entry={entry} deleteEntry={deleteEntry} />
      )}
    </ul>
  )
}

export default Persons