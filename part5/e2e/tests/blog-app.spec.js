const { test, expect, beforeEach, describe } = require('@playwright/test')

describe('Blogs App', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Nicolas Gaete Tan',
        username: 'tannicolas',
        password: 'securePassword'
      }
    })
    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {
    const headingLocator = page.getByRole('heading', {
      name: 'Log in to Blogs App'
    })
    await expect(headingLocator).toBeVisible()
  })
})
