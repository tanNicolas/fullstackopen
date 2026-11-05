const mongoose = require('mongoose')

const authorSchema = mongoose.Schema({
  name: { type: String, required: true },
  born: { type: Number }
})

module.exports = mongoose.model('Author', authorSchema)
