const mongoose = require('mongoose')

const bookSchema = new mongoose.schema({
  title: {
    type: String,
    required: true
  },
  published: {
    type: Number,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  genres: [String]
})

module.exports = mongoose.model('Book', bookSchema)
