import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import BlogForm from './BlogForm'

// in the BlogForm component there's an http post call to /api/blogs in blogService.create
// that's why we have to mock the response, otherwise the test hangs
vi.mock('../services/blogs', () => ({
  default: {
    create: vi
      .fn()
      .mockResolvedValue({ title: 'a', author: 'b', url: 'http://c.com' })
  }
}))

test('<BlogForm /> updates calls onSubmit handler', async () => {
  const onBlogCreated = vi.fn()
  const showToast = vi.fn()
  const user = userEvent.setup()

  render(<BlogForm showToast={showToast} onBlogCreated={onBlogCreated} />)
  await user.type(screen.getByRole('textbox', { name: 'title' }), 'a')
  await user.type(screen.getByRole('textbox', { name: 'author' }), 'b')
  await user.type(screen.getByRole('textbox', { name: 'url' }), 'http://c.com')
  await user.click(screen.getByRole('button', { name: 'Create' }))

  expect(onBlogCreated.mock.calls).toHaveLength(1)
})
