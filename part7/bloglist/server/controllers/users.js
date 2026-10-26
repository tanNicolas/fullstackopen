const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')

usersRouter.post('/', async (req, res) => {
  const { username, name, password } = req.body

  if (!username || !password) {
    return res
      .status(422)
      .json({ error: 'username and password are both required' })
  }

  const validations = {
    username,
    password
  }

  for (const [key, value] of Object.entries(validations))
    if (String(value).trim().length < 3) {
      return res
        .status(422)
        .json({ error: `${key} must be at least 3 characters long` })
    }

  // if (User.find({ username: username })) {
  //   return res.status(409).json({ error: 'username already exists' })
  // }

  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const user = new User({
    username,
    name,
    passwordHash
  })

  const savedUser = await user.save()

  res.status(201).json(savedUser)
})

usersRouter.get('/', async (req, res) => {
  const users = await User.find({}).populate('blogs', {
    url: 1,
    title: 1,
    author: 1
  })
  res.status(200).json(users)
})

usersRouter.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).populate('blogs', {
    url: 1,
    title: 1,
    author: 1
  })
  if (!user) {
    return res.status(404).end()
  }
  res.json(user)
})

module.exports = usersRouter
