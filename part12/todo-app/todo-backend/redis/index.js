const redis = require('redis')
const { REDIS_URL } = require('../util/config')
const { Todo } = require('../mongo/index')

let set
let get

if (!REDIS_URL) {
  const redisIsDisabled = () => {
    console.log('No REDIS_URL set, Redis is disabled')
    return null
  }
  set = redisIsDisabled
  get = redisIsDisabled
} else {
  let client = redis.createClient({
    url: REDIS_URL
  })

  client.on('error', (err) => console.log('Redis Client Error', err))

  client.connect().then(async () => {
    console.log('Connected to Redis')
    const totalTodos = await Todo.countDocuments()
    const todosCounter = await get('addedTodos')
    if (todosCounter === null) {
      await set('addedTodos', totalTodos)
    }
  })

  get = (...args) => client.get(...args)
  set = (...args) => client.set(...args)

}

module.exports = {
  get,
  set,
}
