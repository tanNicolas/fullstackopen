import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS } from '../queries'
import { useState } from 'react'

const Books = props => {
  // const [filter, setFilter] = useState(null)      react state implementation
  const result = useQuery(ALL_BOOKS)
  const [currentFilter, setCurrentFilter] = useState('all genres')

  if (!props.show) {
    return null
  }
  if (result.loading) {
    return <div>Loading...</div>
  }

  const books = result.data.allBooks
  let allGenres = []
  books.forEach(book => (allGenres = [...allGenres, ...book.genres]))
  allGenres = [...new Set(allGenres)]
  allGenres.push('all genres')

  const onFilter = event => {
    // setFilter(event.target.value)      react state implementation
    // if (event.target.value === 'all') setFilter(null)      react state implementation

    setCurrentFilter(event.target.value)
    result.refetch({ genre: event.target.value })
    if (event.target.value === 'all genres') result.refetch({ genre: null })
    else result.refetch({ genre: event.target.value })
  }

  // const filteredBooks = filter ? books.filter(book => book.genres.includes(filter)) : books      react state implementation

  return (
    <div>
      <h2>books</h2>
      <div>
        in genre: <span id="genre">{currentFilter}</span>
      </div>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {result.data.allBooks.map(a => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {allGenres.map(g => (
        <button key={g} onClick={onFilter} value={g}>
          {g}
        </button>
      ))}
    </div>
  )
}

export default Books
