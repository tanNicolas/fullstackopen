import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { ALL_AUTHORS, UPDATE_AUTHOR_BIRTH } from '../queries'

const BirthForm = ({ authors }) => {
  const [author, setAuthor] = useState('')
  const [born, setBorn] = useState('')
  const [updateAuthor] = useMutation(UPDATE_AUTHOR_BIRTH, {
    refetchQueries: [{ query: ALL_AUTHORS }]
  })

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
            name='name'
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
            required
          />
        </label>
        <button type="submit" style={{ width: 'fit-content' }}>
          update author
        </button>
      </form>
    </div>
  )
}

export default BirthForm