import { useMutation, useQuery } from '@apollo/client/react'
import { useState } from 'react'
import { ALL_AUTHORS, UPDATE_AUTHOR_BIRTH } from '../queries'

const Authors = props => {
  const [author, setAuthor] = useState('')
  const [born, setBorn] = useState('')
  const result = useQuery(ALL_AUTHORS)
  const [updateAuthor] = useMutation(UPDATE_AUTHOR_BIRTH, {
    refetchQueries: [{ query: ALL_AUTHORS }]
  })

  if (!props.show) {
    return null
  }
  if (result.loading) {
    return <div>Loading...</div>
  }
  const authors = result.data.allAuthors

  const updateAuthorBirth = async event => {
    event.preventDefault()
    await updateAuthor({
      variables: { author: author, born: parseInt(born) }
    })
    setAuthor('')
    setBorn('')
  }

  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map(a => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Set birthyear</h3>
      <form
        onSubmit={updateAuthorBirth}
        style={{ display: 'flex', flexDirection: 'column' }}
      >
        <label>
          name
          <select
            id="author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          >
            {authors.map(a => (
              <option key={a.id} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          born
          <input
            type="number"
            value={born}
            onChange={({ target }) => setBorn(target.value)}
          />
        </label>
        <button type="submit" style={{ width: 'fit-content' }}>
          update author
        </button>
      </form>
    </div>
  )
}

export default Authors
