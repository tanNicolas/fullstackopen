require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const app = express()
const Person = require("./models/person")

app.use(express.static('dist'))

const customMiddleware = (req, res) => {
  if (req.method === "POST")
    return `${JSON.stringify(req.body)}`
}

morgan.token('fso', customMiddleware)

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :fso'))

let hardcodedPersons = [
  {
    "id": "1",
    "name": "Arto Hellas",
    "number": "040-123456"
  },
  {
    "id": "2",
    "name": "Ada Lovelace",
    "number": "39-44-5323523"
  },
  {
    "id": "3",
    "name": "Dan Abramov",
    "number": "12-43-234345"
  },
  {
    "id": "4",
    "name": "Mary Poppendieck",
    "number": "39-23-6423122"
  }
]

app.get("/", (req, res) => {
  res.send("Hello World from Part 3 Phonebook!")
})

app.get("/api/persons", (req, res) => {
  Person.find({})
    .then(persons => {
      res.json(persons)
    })
})

const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const UPPER_ID_LIMIT = 1000

const generateId = () => {
  const usedIds = persons.map(p => Number(p.id))
  if (usedIds.length === UPPER_ID_LIMIT)
    return null
  let id
  do {
    id = getRandomInt(1, UPPER_ID_LIMIT)
  } while (usedIds.includes(id))
  return id
}

app.post("/api/persons", (req, res) => {
  const body = req.body
  if (!body.name) {
    return res.status(400).json(
      { error: "Name missing" }
    )
  }

  const namesSaved = persons.map(p => p.name)
  if (namesSaved.includes(body.name)) {
    return res.status(400).json(
      { error: `${body.name} already saved` }
    )
  }

  if (!body.number) {
    return res.status(400).json(
      { error: "Number missing" }
    )
  }

  const id = generateId()
  if (id === null) {
    return res.status(400).json(
      { error: "No more Person slots left" }
    )
  }

  const person = {
    id: String(id),
    name: body.name,
    number: body.number
  }
  persons = persons.concat(person)
  res.json(person)
})

app.get("/api/persons/:id", (req, res) => {
  const id = req.params.id
  Person.findById(id)
    .then(person => {
      if (!person) {
        return res.status(404).send("Person not found")
      }
      return res.json(person)
    })
    .catch((e) => {
      return res.status(404).send("An error ocurred querying database")
    })
})

app.delete("/api/persons/:id", (req, res) => {
  const id = req.params.id
  persons = persons.filter(p => p.id !== id)
  res.status(204).end()
})

app.get("/info", (req, res) => {
  const requestTime = new Date().toString()
  res.send(
    `<div>Phonebook has info for ${persons.length} people</div>
    <div>${requestTime}</div>`
  )
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}, check http://localhost:${PORT}`)
})