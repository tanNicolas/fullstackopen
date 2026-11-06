const mongoose = require('mongoose')

const bookSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2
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
