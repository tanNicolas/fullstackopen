const mongoose = require('mongoose')

const bookSchema = mongoose.Schema({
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
