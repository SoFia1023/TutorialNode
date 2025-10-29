// Punto de entrada del servicio: crea la app y la expone en un puerto configurable.
const { createApp } = require('./app')

// Puerto configurable desde variable de entorno (por defecto 3000)
const PORT = Number(process.env.PORT) || 3000

// Crear instancia de la aplicación
const app = createApp()

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servicio Random Quotes escuchando en el puerto ${PORT}`)
})
