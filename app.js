const dotenv = require('dotenv')
dotenv.config()

const express = require('express')
const app = express()

const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello! This app is deployed using GHA + Docker + AWS!')
})

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`)
})