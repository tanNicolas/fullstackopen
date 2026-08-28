import Entry from "./Entry"

const Persons = ({ filteredEntries }) => {
  return (
    <ul>
      {filteredEntries.map(
        entry => <Entry key={entry.name} entry={entry} />
      )}
    </ul>
  )
}

export default Persons