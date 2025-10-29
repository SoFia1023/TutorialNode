// Aquí configuramos Express, definimos middlewares y rutas.
const express = require('express')
const { quotes, getRandomQuote } = require('./quotes')

function createApp() {
  const app = express()

  // Middleware para parsear JSON
  app.use(express.json())

  // Ruta raíz: documentación mínima
  app.get('/', (req, res) => {
    res.json({
      status: 'ok',
      message: 'Welcome to the Random Quotes API',
      endpoints: {
        random: '/quotes/random',
        all: '/quotes',
        byId: '/quotes/:id'
      }
    })
  })

  // Ruta para obtener todas las frases
  app.get('/quotes', (req, res) => {
    res.json({
      count: quotes.length,
      data: quotes
    })
  })

  // Ruta para obtener una frase aleatoria
  app.get('/quotes/random', (req, res) => {
    res.json(getRandomQuote())
  })

  // Ruta para obtener una frase por ID
  app.get('/quotes/:id', (req, res) => {
    const id = Number(req.params.id)
    const quote = quotes.find(entry => entry.id === id)

    if (!quote) {
      return res.status(404).json({
        error: `Quote with id ${id} not found`
      })
    }

    return res.json(quote)
  })

  return app
}

module.exports = { createApp }
