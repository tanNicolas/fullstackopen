const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')
const jwt = require('jsonwebtoken')

blogsRouter.get('/', async (_req, res) => {
  const blogs = await Blog.find({}).populate('user', {
    username: 1,
    name: 1
  })
  res.json(blogs)
})

blogsRouter.post('/', async (req, res) => {
  if (!req.token) {
    return res.status(401).json({ error: 'No Authorization provided' })
  }
  const decodedToken = jwt.verify(req.token, process.env.SECRET)
  if (!decodedToken.id) {
    return res.status(401).json({ error: 'Invalid token' })
  }

  const tokenUser = await User.findById(decodedToken.id)
  if (!tokenUser) {
    return res.status(401).json({ error: "User doesn't exists" })
  }

  // save the blog with an id reference to the user
  const bodyWithUser = { ...req.body, user: tokenUser._id }
  const blog = new Blog(bodyWithUser)
  const savedBlog = await blog.save()

  // the other way around, update the user with a ref to the blog
  tokenUser.blogs = tokenUser.blogs.concat(savedBlog._id)
  await tokenUser.save()

  res.status(201).json(savedBlog)
})

blogsRouter.delete('/:id', async (req, res) => {
  if (!req.token) {
    return res.status(401).json({ error: 'No Authorization provided' })
  }

  const decodedToken = jwt.verify(req.token, process.env.SECRET)
  if (!decodedToken.id) {
    return res.status(401).json({ error: 'Invalid token' })
  }

  const blogToDelete = await Blog.findById(req.params.id)
  if (blogToDelete.user.toString() === decodedToken.id.toString()) {
    await Blog.findByIdAndDelete(req.params.id)
  }
  res.status(204).end() // 204 response anyways
})

blogsRouter.put('/:id', async (req, res) => {
  const blog = await Blog.findById(req.params.id)
  if (!blog) {
    return res.status(404).end()
  }
  const { operation } = req.body
  if (!operation) {
    return res
      .status(400)
      .json({ error: 'Need to submit an operation property' })
  }
  const allowedOperations = ['add', 'remove']
  if (!allowedOperations.includes(operation)) {
    return res
      .status(400)
      .json({ error: "operation property can be either 'add' or 'remove'" })
  }
  if (operation === 'add') {
    blog.likes++
  } else if (operation === 'remove') {
    blog.likes--
  }
  const updatedBlog = await blog.save()
  res.json(updatedBlog)
})

module.exports = blogsRouter
