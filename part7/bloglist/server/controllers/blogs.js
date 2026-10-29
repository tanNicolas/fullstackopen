const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const middleware = require('../utils/middleware')

blogsRouter.get('/', async (_req, res) => {
  const blogs = await Blog.find({}).populate('user', {
    username: 1,
    name: 1
  })
  res.json(blogs)
})

blogsRouter.post('/', middleware.userExtractor, async (req, res) => {
  // save the blog with an id reference to the user
  const bodyWithUser = { ...req.body, user: req.user._id }
  const blog = new Blog(bodyWithUser)
  const savedBlog = await blog.save()

  // the other way around, update the user with a ref to the blog
  req.user.blogs = req.user.blogs.concat(savedBlog._id)
  await req.user.save()

  res.status(201).json(savedBlog)
})

blogsRouter.delete('/:id', middleware.userExtractor, async (req, res) => {
  const blogToDelete = await Blog.findById(req.params.id)
  if (!blogToDelete) {
    return res.status(404).end()
  }
  if (blogToDelete.user.toString() === req.user.id.toString()) {
    await Blog.findByIdAndDelete(req.params.id)
  }
  res.status(204).end() // 204 response anyways
})

blogsRouter.put('/:id', middleware.userExtractor, async (req, res) => {
  const blog = await Blog.findById(req.params.id)
  if (!blog) {
    return res.status(404).end()
  }
  blog.set({ ...req.body })
  const updatedBlog = await blog.save()
  res.json(updatedBlog)
})

blogsRouter.get('/:id', middleware.userExtractor, async (req, res) => {
  const blog = await Blog.findById(req.params.id)
  if (!blog) {
    return res.status(404).end()
  }
  res.json(blog)
})

blogsRouter.post(
  '/:id/comments',
  middleware.userExtractor,
  async (req, res) => {
    const blog = await Blog.findById(req.params.id)
    if (!blog) {
      return res.status(404).end()
    }
    blog.comments.push({ text: req.body.text })
    const updatedBlog = await blog.save()
    res.json(updatedBlog)
  }
)

module.exports = blogsRouter
