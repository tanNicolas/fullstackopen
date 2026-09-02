const Entry = ({ entry, deleteEntry }) => {
  return <li>{entry.name} {entry.number} <button onClick={() => deleteEntry(entry.id, entry.name)}>delete</button></li>
}

export default Entry