const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blogs App', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Nicolas Gaete Tan',
        username: 'tannicolas',
        password: 'securePassword'
      }
    })
    await request.post('/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })
    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    const headingLocator = page.getByRole('heading', {
      name: 'Log in to Blogs App'
    })
    await expect(headingLocator).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'tannicolas', 'securePassword')
      const loggedInMessage = page.getByText('Nicolas Gaete Tan is logged in')
      await expect(loggedInMessage).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'tannicolas', 'wrongPassword')
      const errorDiv = page.locator('.error-message')
      await expect(errorDiv).toContainText('Wrong credentials')
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'tannicolas', 'securePassword')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'Canonical string reduction',
        'Edsger W. Dijkstra',
        'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
      )
      const notificationDiv = page.locator('.notification')
      await expect(notificationDiv).toHaveText(
        'Blog added: Canonical string reduction by Edsger W. Dijkstra'
      )
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(
        page,
        'Canonical string reduction',
        'Edsger W. Dijkstra',
        'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
      )
      await page.getByRole('button', { name: 'view' }).click()
      const likesLocator = page.locator('span.likes-count')
      const initialLikes = await likesLocator.textContent()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(likesLocator).toHaveText(`${Number(initialLikes) + 1}`)
    })

    test('a blog can be deleted', async ({ page }) => {
      await createBlog(
        page,
        'Canonical string reduction',
        'Edsger W. Dijkstra',
        'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
      )
      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.locator('.blog')).toContainText(
        'Canonical string reduction - Edsger W. Dijkstra'
      )
      page.once('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()
      await expect(page.locator('.blog')).toHaveCount(0)
    })

    test.only('only the user who added a blog can see the corresponding delete button', async ({
      page
    }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await createBlog(
        page,
        'Full Stack Open',
        'University of Helsinki',
        'https://fullstackopen.com/en/'
      )
      const createdBlog = page.locator('.blog').first()
      await expect(createdBlog).toContainText(
        'Full Stack Open - University of Helsinki'
      )
      await page.getByRole('button', { name: 'view' }).click()
      await expect(
        createdBlog.getByRole('button', { name: 'remove' })
      ).toHaveCount(1)
      await page.getByRole('button', { name: 'Logout' }).click()
      await loginWith(page, 'tannicolas', 'securePassword')
      await page.getByRole('button', { name: 'view' }).click()
      await expect(
        createdBlog.getByRole('button', { name: 'remove' })
      ).toHaveCount(0)
    })
  })
})
