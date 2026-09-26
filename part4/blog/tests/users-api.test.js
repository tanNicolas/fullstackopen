const { test, after, beforeEach, describe } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')
const assert = require('node:assert')

const api = supertest(app)

const rootUser = {
  username: 'root',
  name: 'Nicolas Gaete Tan',
  password: 'securePassword'
}

describe('users api integration tests', () => {
  beforeEach(async () => {
    await User.deleteMany({})
    await api
      .post('/api/users')
      .send(rootUser)
      .expect(201)
      .expect('Content-Type', /application\/json/)
  })

  test("an invalid user can't be created and fails with status code 422", async () => {
    const missingUsername = {
      password: 'password'
    }
    const missingUsernameResponse = await api
      .post('/api/users')
      .send(missingUsername)
      .expect(422)
      .expect('Content-Type', /application\/json/)

    assert.ok(
      missingUsernameResponse.body.error.includes(
        'username and password are both required'
      )
    )

    const missingPassword = {
      username: 'username'
    }
    const missingPasswordResponse = await api
      .post('/api/users')
      .send(missingPassword)
      .expect(422)
      .expect('Content-Type', /application\/json/)

    assert.ok(
      missingPasswordResponse.body.error.includes(
        'username and password are both required'
      )
    )
  })

  test.only('the creation of a non unique username fails with a status code 400', async () => {
    const response = await api.post('/api/users').send(rootUser).expect(400)
    assert.ok(response.body.error.includes('Expected `username` to be unique'))
  })

  test('the creation of a user with username or password not long enough fails with a status code 422', async () => {
    const shortUsernameUser = {
      username: '1',
      name: 'Full Stack Open',
      password: 'safePassword'
    }
    const shortUsernameResponse = await api
      .post('/api/users')
      .send(shortUsernameUser)
      .expect(422)
    assert.ok(
      shortUsernameResponse.body.error.includes(
        'username must be at least 3 characters long'
      )
    )
    const shortPasswordUser = {
      username: 'fullstackopen',
      name: 'Full Stack Open',
      password: '1'
    }
    const shortPasswordResponse = await api
      .post('/api/users')
      .send(shortPasswordUser)
      .expect(422)
    assert.ok(
      shortPasswordResponse.body.error.includes(
        'password must be at least 3 characters long'
      )
    )
  })

  after(async () => {
    await mongoose.connection.close()
  })
})
