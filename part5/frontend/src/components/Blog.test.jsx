import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import userEvent from '@testing-library/user-event'

const user = {
  username: 'root',
  name: 'Nicolas Gaete Tan'
}

const anotherUser = {
  username: 'fso',
  name: 'Full Stack Open'
}

const blogs = [
  {
    _id: '5a422a851b54a676234d17f7',
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
    user: user,
    __v: 0
  }
]

test('blog information and number of likes are displayed to unauth users, buttons are not', () => {
  render(<Blog blogs={blogs} user={null} />)

  const elementByTitle = screen.getByText(blogs[0].title, {
    exact: false
  })
  expect(elementByTitle).toBeDefined()

  const elementByAuthor = screen.getByText(blogs[0].author, {
    exact: false
  })
  expect(elementByAuthor).toBeDefined()

  const elementByUrl = screen.queryByText(blogs[0].url)
  expect(elementByUrl).toBeDefined()

  const elementByLikes = screen.queryByText(`Likes ${blogs[0].likes}`)
  expect(elementByLikes).toBeDefined()

  const likeButton = screen.queryByRole('button', { name: 'like' })
  expect(likeButton).toBeNull()

  const removeButton = screen.queryByRole('button', { name: 'remove' })
  expect(removeButton).toBeNull()
})

test("auth users who are not the blog's creator are shown only the like button", () => {
  render(<Blog blogs={blogs} user={anotherUser} />)

  const likeButton = screen.queryByRole('button', { name: 'like' })
  expect(likeButton).toBeDefined()

  const removeButton = screen.queryByRole('button', { name: 'remove' })
  expect(removeButton).toBeNull()
})

test('clicking the like button twice calls the event handler twice aswell', async () => {
  const mockHandler = vi.fn()
  render(<Blog blogs={blogs} user={user} onBlogLiked={mockHandler} />)
  const testUser = userEvent.setup()

  const button = screen.queryByText('view')
  await testUser.click(button)

  const likeButton = screen.getByRole('button', { name: 'like' })

  await testUser.click(likeButton)
  await testUser.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})

test('the blog creator can see blog info and all buttons', () => {
  render(<Blog blogs={blogs} user={anotherUser} />)

  const elementByTitle = screen.getByText(blogs[0].title, {
    exact: false
  })
  expect(elementByTitle).toBeDefined()

  const elementByAuthor = screen.getByText(blogs[0].author, {
    exact: false
  })
  expect(elementByAuthor).toBeDefined()

  const elementByUrl = screen.queryByText(blogs[0].url)
  expect(elementByUrl).toBeDefined()

  const elementByLikes = screen.queryByText(`Likes ${blogs[0].likes}`)
  expect(elementByLikes).toBeDefined()

  const likeButton = screen.queryByRole('button', { name: 'like' })
  expect(likeButton).toBeDefined()

  const removeButton = screen.queryByRole('button', { name: 'remove' })
  expect(removeButton).toBeDefined()
})
