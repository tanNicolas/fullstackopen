import { render, screen } from '@testing-library/react'
import Blog from './Blog'

test('renders title and author but not url nor likes', () => {
  const blog = {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
    likes: 5,
    user: {
      username: 'root'
    },
    __v: 0
  }
  const user = {
    username: 'root'
  }
  render(<Blog blog={blog} user={user} />)

  const elementByTitle = screen.getByText(blog.title, {
    exact: false
  })
  expect(elementByTitle).toBeDefined()

  const elementByAuthor = screen.getByText(blog.author, {
    exact: false
  })
  expect(elementByAuthor).toBeDefined()

  const elementByUrl = screen.queryByText(blog.url)
  expect(elementByUrl).toBeNull()

  const elementByLikes = screen.queryByText(`Likes ${blog.likes}`)
  expect(elementByLikes).toBeNull()
})
