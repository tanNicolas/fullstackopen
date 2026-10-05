import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import userEvent from '@testing-library/user-event'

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

test('renders title and author but not url nor likes', () => {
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

test('url and likes are rendered after the button view is cliked', async () => {
  render(<Blog blog={blog} user={user} />)

  const testUser = userEvent.setup()
  const button = screen.queryByText('view')
  await testUser.click(button)

  const elementByUrl = screen.queryByText(blog.url)
  expect(elementByUrl).toBeDefined()

  const elementByLikes = screen.queryByText(`Likes ${blog.likes}`)
  expect(elementByLikes).toBeDefined()
})

test('clicking the like button twice calls the event handler twice aswell', async () => {
  const mockHandler = vi.fn()
  render(<Blog blog={blog} user={user} onBlogLiked={mockHandler} />)
  const testUser = userEvent.setup()

  const button = screen.queryByText('view')
  await testUser.click(button)

  const likeButton = screen.getByRole('button', { name: 'like' })

  await testUser.click(likeButton)
  await testUser.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})
