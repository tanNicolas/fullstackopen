import { gql } from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import { ALL_AUTHORS } from '../queries'
import { UPDATE_AUTHOR_BIRTH } from '../queries'
import { useMutation } from '@apollo/client/react'
import { useState } from 'react'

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
    // setAuthor('')
    // setBorn('')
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
      <form onSubmit={updateAuthorBirth}>
        <div>
          <label>
            name
            <input
              type="text"
              value={author}
              onChange={({ target }) => setAuthor(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            born
            <input
              type="number"
              value={born}
              onChange={({ target }) => setBorn(target.value)}
            />
          </label>
        </div>
        <button type="submit">update author</button>
      </form>
    </div>
  )
}

export default Authors
