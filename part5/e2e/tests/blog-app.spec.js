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

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.getByLabel('username').fill('tannicolas')
      await page.getByLabel('password').fill('securePassword')
      await page.getByRole('button', { name: 'Login' }).click()
      const loggedInMessage = page.getByText('Nicolas Gaete Tan is logged in')
      await expect(loggedInMessage).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByLabel('username').fill('tannicolas')
      await page.getByLabel('password').fill('wrongpassword')
      await page.getByRole('button', { name: 'Login' }).click()
      const errorDiv = page.locator('.error-message')
      await expect(errorDiv).toContainText('Wrong credentials')
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')
    })
  })
})
