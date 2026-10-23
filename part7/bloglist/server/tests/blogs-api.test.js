const { test, after, beforeEach, describe } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')
const assert = require('node:assert')

const api = supertest(app)

const initialBlogs = [
  {
    _id: '5a422a851b54a676234d17f7',
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
    __v: 0
  },
  {
    _id: '5a422aa71b54a676234d17f8',
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
    likes: 5,
    __v: 0
  },
  {
    _id: '5a422b3a1b54a676234d17f9',
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 7,
    __v: 0
  }
]

const rootUser = {
  username: 'root',
  name: 'Nicolas Gaete Tan',
  password: 'securePassword'
}

describe('integration tests', () => {
  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})
    const createUserResponse = await api
      .post('/api/users')
      .send(rootUser)
      .expect(201)

    for (const blog of initialBlogs) {
      const blogWithUser = new Blog({
        ...blog,
        user: createUserResponse.body.id
      })
      await blogWithUser.save()
    }
  })

  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')
    assert.strictEqual(response.body.length, initialBlogs.length)
  })

  test('a specific blog is within the returned notes', async () => {
    const response = await api.get('/api/blogs')
    const titles = response.body.map(b => b.title)
    assert.strictEqual(titles.includes('React patterns'), true)
  })

  test('unique identifier of blogs is called id', async () => {
    const response = await api.get('/api/blogs')
    const fields = response.body.map(b => Object.keys(b))
    // check if all blogs have an id field
    assert.ok(fields.every(f => f.includes('id')))
    // check if all blogs have valid mongodb object ids
    assert.ok(response.body.every(b => mongoose.isObjectIdOrHexString(b.id)))
  })

  test('a valid blog can be added', async () => {
    const newBlog = {
      title: 'Full Stack Open is really cool',
      author: 'Nicolas Gaete Tan',
      url: 'http://www.example.com',
      likes: 100
    }
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)

    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const response = await api.get('/api/blogs')
    const titles = response.body.map(b => b.title)
    assert.strictEqual(response.body.length, initialBlogs.length + 1)
    assert(titles.includes(newBlog.title))
  })

  test("a blog without a title can't be added", async () => {
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)

    const invalidBlog = {
      // title: 'Full Stack Open is really cool',
      author: 'Nicolas Gaete Tan',
      url: 'https://www.example.com',
      likes: 100
    }
    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .send(invalidBlog)
      .expect(400)
  })

  test("a blog without a url can't be added", async () => {
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)

    const invalidBlog = {
      title: 'Full Stack Open is really cool',
      author: 'Nicolas Gaete Tan',
      // url: 'https://www.example.com',
      likes: 100
    }
    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .send(invalidBlog)
      .expect(400)
  })

  test('the creation of a blog without the likes field defaults to 0', async () => {
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)

    const blogMissingLikes = {
      title: 'Full Stack Open is really cool',
      author: 'Nicolas Gaete Tan',
      url: 'http://www.example.com'
      // likes: 100
    }
    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .send(blogMissingLikes)
      .expect(201)

    const response = await api.get('/api/blogs')
    const addedBlog = response.body.find(
      x => x.title === 'Full Stack Open is really cool'
    )
    assert.strictEqual(addedBlog.likes, 0)
  })

  test('the creation of a blog without auth fails with a status code 401', async () => {
    const newBlog = {
      title: 'Full Stack Open is really cool',
      author: 'Nicolas Gaete Tan',
      url: 'http://www.example.com',
      likes: 100
    }
    await api.post('/api/blogs').send(newBlog).expect(401)
  })

  test('a blog can be deleted', async () => {
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)

    const blogsAtStart = await api.get('/api/blogs')
    const blogToDelete = blogsAtStart.body[0]
    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .expect(204)
    const blogsAfterDelete = await api.get('/api/blogs')
    const ids = blogsAfterDelete.body.map(b => b.id)
    assert(!ids.includes(blogToDelete.id))
    assert.strictEqual(blogsAfterDelete.body.length, initialBlogs.length - 1)
  })

  test('a blog deletion with an invalid id fails with status 400', async () => {
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)
    const invalidId = '1'
    assert(!mongoose.isObjectIdOrHexString(invalidId))
    await api
      .delete(`/api/blogs/${invalidId}`)
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .expect(400)
    const blogs = await api.get('/api/blogs')
    assert.strictEqual(blogs.body.length, initialBlogs.length)
  })

  test('a blog can have its likes increased', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToUpdate = blogs.body[0]
    const likesBeforeUpdate = blogToUpdate.likes
    console.log(blogToUpdate)
    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ likes: likesBeforeUpdate + 1 })
      .expect(200)
    assert.strictEqual(response.body.likes, likesBeforeUpdate + 1)
  })

  test('a blog can have its likes decreased', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToUpdate = blogs.body[0]
    const likesBeforeUpdate = blogToUpdate.likes
    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ likes: likesBeforeUpdate - 1 })
      .expect(200)
    assert.strictEqual(response.body.likes, likesBeforeUpdate - 1)
  })

  test('a blog update with an invalid id fails with status 400', async () => {
    const invalidId = '1'
    assert(!mongoose.isObjectIdOrHexString(invalidId))
    await api
      .put(`/api/blogs/${invalidId}`)
      .send({ operation: 'add' })
      .expect(400)
  })

  test('an update of non existent blog fails with status 404', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToDelete = blogs.body[0]
    const loginResponse = await api
      .post('/api/login')
      .send(rootUser)
      .expect(200)
    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', 'Bearer ' + loginResponse.body.token)
      .expect(204)
    await api
      .put(`/api/blogs/${blogToDelete.id}`)
      .send({ operation: 'add' })
      .expect(404)
  })

  after(async () => {
    await mongoose.connection.close()
  })
})
