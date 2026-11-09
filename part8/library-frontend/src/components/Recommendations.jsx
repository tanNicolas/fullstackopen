import { ME, ALL_BOOKS } from '../queries'
import { useQuery } from '@apollo/client/react'

const Recommendations = props => {
  if (!props.show) return null

  const meQuery = useQuery(ME)
  const favoriteGenre = meQuery.data?.me?.favoriteGenre

  const booksQuery = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre // skip if favoriteGenre is falsy
  })

  if (meQuery.loading || booksQuery.loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h2>recommendations</h2>
      <div>
        books in your favorite genre <b>{favoriteGenre}</b>
      </div>
      <div>
        <table>
          <tbody>
            <tr>
              <th></th>
              <th>author</th>
              <th>published</th>
            </tr>
            {booksQuery.data.allBooks.map(a => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.author.name}</td>
                <td>{a.published}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Recommendations
