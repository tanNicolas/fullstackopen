const express = require('express')
const app = express()

// get the port from env variable
const PORT = process.env.PORT || 5001

// change to trigger the gh action part11-pipeline and versioning
app.use(express.static('dist'))

app.get('/healthcheck', (_req, res) => {
  res.send('ok')
})

const start = async () => {
  await app.listen(PORT)
  console.log(`server started on port ${PORT}`)
}

start()
