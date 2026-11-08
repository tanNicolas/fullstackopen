import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS } from '../queries'
import { useState } from 'react'

const Books = props => {
  const [filter, setFilter] = useState(null)
  const result = useQuery(ALL_BOOKS)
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
  allGenres.push('all')

  const onFilter = event => {
    console.log(event.target.value)
    setFilter(event.target.value)
    if (event.target.value === 'all') setFilter(null)
  }

  const filteredBooks = filter ? books.filter(book => book.genres.includes(filter)) : books

  return (
    <div>
      <h2>books</h2>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {filteredBooks.map(a => (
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
