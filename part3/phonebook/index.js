require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const app = express()
const Person = require('./models/person')

app.use(express.static('dist'))

const customMiddleware = (req, _res) => {
  if (req.method === 'POST')
    return `${JSON.stringify(req.body)}`
}

morgan.token('fso', customMiddleware)

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :fso'))

// replaced by mongo db
let _hardcodedPersons = [
  {
    'id': '1',
    'name': 'Arto Hellas',
    'number': '040-123456'
  },
  {
    'id': '2',
    'name': 'Ada Lovelace',
    'number': '39-44-5323523'
  },
  {
    'id': '3',
    'name': 'Dan Abramov',
    'number': '12-43-234345'
  },
  {
    'id': '4',
    'name': 'Mary Poppendieck',
    'number': '39-23-6423122'
  }
]

app.get('/', (req, res) => {
  res.send('Hello World from Part 3 Phonebook!')
})

app.get('/api/persons', (req, res) => {
  Person.find({})
    .then(persons => {
      res.json(persons)
    })
})

// these are deprecated after using mongodb ---------------------

// const getRandomInt = (min, max) => {
//   return Math.floor(Math.random() * (max - min + 1)) + min
// }
// const UPPER_ID_LIMIT = 1000
// const _generateId = () => {
//   const usedIds = persons.map(p => Number(p.id))
//   if (usedIds.length === UPPER_ID_LIMIT)
//     return null
//   let id
//   do {
//     id = getRandomInt(1, UPPER_ID_LIMIT)
//   } while (usedIds.includes(id))
//   return id
// }

// -------------------------------------------------------------

app.post('/api/persons', (req, res, next) => {
  const body = req.body
  if (!body.name) {
    return res.status(400).json(
      { error: 'Name missing' }
    )
  }
  if (!body.number) {
    return res.status(400).json(
      { error: 'Number missing' }
    )
  }

  Person.find({}).then(
    persons => {
      if (persons.map(p => p.name).includes(body.name)) {
        const savedPerson = persons.find(p => p.name === body.name)
        req.method = 'PUT'
        req.url = `/api/persons/${savedPerson.id}`
        return next()
      }
      const personToSave = new Person(
        { name: body.name, number: body.number }
      )
      personToSave.save()
        .then(saved => res.json(saved))
        .catch(error => next(error))
    }
  )
})

// did 3.8 before time
app.get('/api/persons/:id', (req, res, next) => {
  const id = req.params.id
  Person.findById(id)
    .then(person => {
      if (!person) {
        return res.status(404).send('Person not found')
      }
      return res.json(person)
    })
    .catch((error) => next(error))
})

app.delete('/api/persons/:id', (req, res, next) => {
  Person.findByIdAndDelete(req.params.id)
    .then(() => {
      return res.status(204).end()
    })
    .catch((error) => next(error))
})

app.put('/api/persons/:id', (req, res, next) => {
  const { name, number } = req.body

  Person.findById(req.params.id)
    .then(person => {
      if (!person) {
        return res.status(404).end()
      }
      person.name = name
      person.number = number

      return person.save().then((updatedPerson) => {
        res.json(updatedPerson)
      })
    })
    .catch(error => next(error))
})

app.get('/info', (req, res) => {
  const requestTime = new Date().toString()
  Person.find({})
    .then(persons => {
      res.send(
        `<div>Phonebook has info for ${persons.length} people</div>
        <div>${requestTime}</div>`
      )
    })
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'Unknown endpoint' })
}

app.use(unknownEndpoint)

const errorHandler = (error, req, response, next) => {
  console.error(error)
  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'Malformatted MongoDB id' })
  }
  if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }
  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}, check http://localhost:${PORT}`)
})