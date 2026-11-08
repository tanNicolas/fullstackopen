const Book = require('./models/book')
const Author = require('./models/author')
const { GraphQLError } = require('graphql')
const jwt = require('jsonwebtoken')
const User = require('./models/user')

let _authors = [
  {
    name: 'Robert Martin',
    id: 'afa51ab0-344d-11e9-a414-719c6709cf3e',
    born: 1952
  },
  {
    name: 'Martin Fowler',
    id: 'afa5b6f0-344d-11e9-a414-719c6709cf3e',
    born: 1963
  },
  {
    name: 'Fyodor Dostoevsky',
    id: 'afa5b6f1-344d-11e9-a414-719c6709cf3e',
    born: 1821
  },
  {
    name: 'Joshua Kerievsky', // birthyear not known
    id: 'afa5b6f2-344d-11e9-a414-719c6709cf3e'
  },
  {
    name: 'Sandi Metz', // birthyear not known
    id: 'afa5b6f3-344d-11e9-a414-719c6709cf3e'
  }
]

let _books = [
  {
    title: 'Clean Code',
    published: 2008,
    author: 'Robert Martin',
    id: 'afa5b6f4-344d-11e9-a414-719c6709cf3e',
    genres: ['refactoring']
  },
  {
    title: 'Agile software development',
    published: 2002,
    author: 'Robert Martin',
    id: 'afa5b6f5-344d-11e9-a414-719c6709cf3e',
    genres: ['agile', 'patterns', 'design']
  },
  {
    title: 'Refactoring, edition 2',
    published: 2018,
    author: 'Martin Fowler',
    id: 'afa5de00-344d-11e9-a414-719c6709cf3e',
    genres: ['refactoring']
  },
  {
    title: 'Refactoring to patterns',
    published: 2008,
    author: 'Joshua Kerievsky',
    id: 'afa5de01-344d-11e9-a414-719c6709cf3e',
    genres: ['refactoring', 'patterns']
  },
  {
    title: 'Practical Object-Oriented Design, An Agile Primer Using Ruby',
    published: 2012,
    author: 'Sandi Metz',
    id: 'afa5de02-344d-11e9-a414-719c6709cf3e',
    genres: ['refactoring', 'design']
  },
  {
    title: 'Crime and punishment',
    published: 1866,
    author: 'Fyodor Dostoevsky',
    id: 'afa5de03-344d-11e9-a414-719c6709cf3e',
    genres: ['classic', 'crime']
  },
  {
    title: 'Demons',
    published: 1872,
    author: 'Fyodor Dostoevsky',
    id: 'afa5de04-344d-11e9-a414-719c6709cf3e',
    genres: ['classic', 'revolution']
  }
]

const AUTHOR_MINIMAL_LENGTH = 3
const TITLE_MINIMAL_LENGTH = 3

const resolvers = {
  Query: {
    bookCount: async () => Book.collection.countDocuments(),
    authorCount: async () => Author.collection.countDocuments(),
    allBooks: async (root, args) => {
      // no db implementation, i'll leave this commented for study purposes
      // books.filter(
      //   book =>
      //     // short circuit evaluation
      //     (!args.author || book.author === args.author) && // if no author is provided: !args.author = true => true or anything = true, get all books
      //     (!args.genre || book.genres.includes(args.genre)) // on the other hand if genre is provided: false or expression, evaluate right expression
      // ),

      const query = {}
      if (args.author) {
        query.author = args.author
      }
      if (args.genre) {
        query.genres = args.genre
      }
      return Book.find(query)
    },
    allAuthors: async () => {
      // no db implementation, i'll leave this commented for study purposes
      // authors.map(item => ({
      //   ...item,
      //   bookCount: books.filter(book => book.author === item.name).length
      // }))

      const authors = await Author.find({})
      const books = await Book.find({})
      for (const author of authors) {
        author.bookCount = books.filter(
          book => book.author === author.name
        ).length
      }
      return authors
    },
    me: (root, args, context) => {
      return context.currentUser
    }
  },
  Mutation: {
    addBook: async (root, args, context) => {
      // no db implementation, i'll leave this commented for study purposes
      // const book = { ...args, id: uuid() }
      // const authorNames = authors.map(author => author.name)
      // if (!authorNames.includes(book.author)) {
      //   authors = authors.concat({ name: book.author, id: uuid() })
      // }
      // books = books.concat(book)
      // return book

      const currentUser = context.currentUser
      if (!currentUser) {
        throw new GraphQLError('not authenticated', {
          extensions: {
            code: 'UNAUTHENTICATED'
          }
        })
      }

      if (args.author.length < AUTHOR_MINIMAL_LENGTH) {
        throw new GraphQLError(
          `Author name must be at least ${AUTHOR_MINIMAL_LENGTH} chars long`,
          {
            extensions: {
              code: 'BAD_USER_INPUT',
              invalidArgs: args.author
            }
          }
        )
      }
      if (args.title.length < TITLE_MINIMAL_LENGTH) {
        throw new GraphQLError(
          `Title name must be at least ${AUTHOR_MINIMAL_LENGTH} chars long`,
          {
            extensions: {
              code: 'BAD_USER_INPUT',
              invalidArgs: args.title
            }
          }
        )
      }
      const bookExists = await Book.findOne({ title: args.title })
      if (bookExists) {
        throw (
          new GraphQLError('A book with this title already exists'),
          {
            extensions: {
              code: 'BAD_USER_INPUT',
              invalidArgs: args.title
            }
          }
        )
      }
      const authors = await Author.distinct('name')
      if (!authors.includes(args.author)) {
        try {
          await Author.create({
            name: args.author
          })
        } catch (error) {
          throw new GraphQLError(`Saving Author failed: ${error.message}`, {
            extensions: {
              code: 'BAD_USER_INPUT',
              invalidArgs: args.author,
              error
            }
          })
        }
      }
      try {
        const book = await Book.create({ ...args })
        return book
      } catch (error) {
        throw new GraphQLError(`Saving Book failed: ${error.message}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args,
            error
          }
        })
      }
    },
    editAuthor: async (root, args, context) => {
      // no db implementation, i'll leave this commented for study purposes
      // const authorNames = authors.map(author => author.name)
      // if (!authorNames.includes(args.name)) return null
      // let author = authors.find(author => author.name === args.name)
      // author.born = args.setBornTo
      // return author

      const currentUser = context.currentUser
      if (!currentUser) {
        throw new GraphQLError('not authenticated', {
          extensions: {
            code: 'UNAUTHENTICATED'
          }
        })
      }

      const author = await Author.findOne({ name: args.name })
      if (!author) return null
      author.born = args.setBornTo
      await author.save()
      return author
    },
    createUser: async (root, args) => {
      const user = new User({
        username: args.username,
        favoriteGenre: args.favoriteGenre
      })
      return user.save().catch(error => {
        throw new GraphQLError(`Error creating user ${error.message}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.username,
            error
          }
        })
      })
    },
    login: async (root, args) => {
      const user = await User.findOne({ username: args.username })

      if (!user || args.password !== 'secret') {
        throw new GraphQLError('wrong credentials', {
          extensions: {
            code: 'BAD_USER_INPUT'
          }
        })
      }

      const userForToken = {
        username: user.username,
        id: user._id
      }

      return { value: jwt.sign(userForToken, process.env.JWT_SECRET) }
    },
    _resetDatabase: async () => {
      if (process.env.NODE_ENV !== 'test') {
        throw new GraphQLError('_resetDatabase is only available in test mode')
      }
      await Author.deleteMany({})
      await Book.deleteMany({})
      await User.deleteMany({})
      return true
    }
  },
  Book: {
    author: root => {
      return {
        name: root.author
      }
    }
  }
}

module.exports = resolvers
