import { ME } from '../queries'
import { useQuery } from '@apollo/client/react'

const Recommendations = props => {
  if (!props.show) return null
  const meQuery = useQuery(ME)
  if (meQuery.loading) {
    return <div>Loading...</div>
  }
  return (
    <div>
      <h2>recommendations</h2>
      <div>
        books in your favorite genre <b>{meQuery.data.me.favoriteGenre}</b>
      </div>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Recommendations
