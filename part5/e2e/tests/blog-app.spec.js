import { test, expect, beforeEach, describe } from '@playwright/test'
import { loginWith, createBlog } from './helper'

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
    page.goto('/login')
    const headingLocator = page.getByRole('heading', {
      name: 'Log in to Application'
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
      const errorDiv = page
        .locator('.MuiPaper-root')
        .filter({ hasText: 'Wrong credentials' })
      await expect(errorDiv).toContainText('Wrong credentials')
      await expect(errorDiv).toHaveRole('alert')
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
      const notificationDiv = page
        .locator('.MuiPaper-root')
        .filter({ hasText: 'Blog added' })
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
      await page
        .locator('a')
        .filter({ hasText: 'Canonical string reduction' })
        .click()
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
      await page
        .locator('a')
        .filter({ hasText: 'Canonical string reduction' })
        .click()
      page.once('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()
      await expect(page.locator('.blog')).toHaveCount(0)
    })

    test('only the user who added a blog can see the corresponding delete button', async ({
      page
    }) => {
      await page.getByRole('button', { name: 'Logout' }).click()
      await loginWith(page, 'mluukkai', 'salainen')
      await createBlog(
        page,
        'Full Stack Open',
        'University of Helsinki',
        'https://fullstackopen.com/en/'
      )

      await page
        .locator('a')
        .filter({ hasText: 'Full Stack Open by University of Helsinki' })
        .click()

      const createdBlog = page.locator('.blog').first()
      await expect(createdBlog).toContainText(
        'Full Stack Open by University of Helsinki'
      )
      await expect(
        createdBlog.getByRole('button', { name: 'remove' })
      ).toHaveCount(1)
      await page.getByRole('button', { name: 'Logout' }).click()
      await loginWith(page, 'tannicolas', 'securePassword')
      await page
        .locator('a')
        .filter({ hasText: 'Full Stack Open by University of Helsinki' })
        .click()
      await expect(
        createdBlog.getByRole('button', { name: 'remove' })
      ).toHaveCount(0)
    })

    test.only('blogs are ordered according to the likes in descending way', async ({
      page
    }) => {
      await createBlog(
        page,
        'Canonical string reduction',
        'Edsger W. Dijkstra',
        'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
      )
      const firstBlog = page
        .locator('.blog')
        .filter({ hasText: 'Canonical string reduction' })
      await firstBlog.getByRole('button', { name: 'view' }).click()
      await firstBlog.getByRole('button', { name: 'like' }).click()
      await expect(firstBlog.locator('span.likes-count')).toHaveText('1')

      await createBlog(
        page,
        'React patterns',
        'Michael Chan',
        'https://reactpatterns.com/'
      )
      const secondBlog = page
        .locator('.blog')
        .filter({ hasText: 'React patterns' })
      await secondBlog.getByRole('button', { name: 'view' }).click()

      await secondBlog.getByRole('button', { name: 'like' }).click()
      await expect(secondBlog.locator('span.likes-count')).toHaveText('1')
      await secondBlog.getByRole('button', { name: 'like' }).click()
      await expect(secondBlog.locator('span.likes-count')).toHaveText('2')

      await createBlog(
        page,
        'Go To Statement Considered Harmful',
        'Michael Chan',
        'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html'
      )
      const thirdBlog = page
        .locator('.blog')
        .filter({ hasText: 'Go To Statement Considered Harmful' })
      await thirdBlog.getByRole('button', { name: 'view' }).click()

      await thirdBlog.getByRole('button', { name: 'like' }).click()
      await expect(thirdBlog.locator('span.likes-count')).toHaveText('1')
      await thirdBlog.getByRole('button', { name: 'like' }).click()
      await expect(thirdBlog.locator('span.likes-count')).toHaveText('2')
      await thirdBlog.getByRole('button', { name: 'like' }).click()
      await expect(thirdBlog.locator('span.likes-count')).toHaveText('3')

      const titles = await page.locator('span.title').allTextContents()
      expect(titles).toEqual([
        'Go To Statement Considered Harmful', // 3 likes
        'React patterns', // 2 likes
        'Canonical string reduction' // 1 like
      ])
    })
  })
})
