// src/quotes.js

const quotes = [
  {
    id: 1,
    text: 'Mover el cuerpo mueve la mente: el ejercicio despeja y enfoca.',
    author: 'Anónimo'
  },
  {
    id: 2,
    text: 'Treinta minutos al día son inversión en energía para las otras veintitrés horas.',
    author: 'Anónimo'
  },
  {
    id: 3,
    text: 'Tu corazón no necesita promesas; necesita latidos fuertes y constantes.',
    author: 'Anónimo'
  },
  {
    id: 4,
    text: 'Fuerza hoy, independencia mañana.',
    author: 'Anónimo'
  },
  {
    id: 5,
    text: 'El sudor es la tinta con la que escribes salud a largo plazo.',
    author: 'Anónimo'
  },
  {
    id: 6,
    text: 'Dormir mejor empieza con cansarte bien.',
    author: 'Anónimo'
  },
  {
    id: 7,
    text: 'Cada repetición baja el estrés y sube la autoestima.',
    author: 'Anónimo'
  },
  {
    id: 8,
    text: 'Huesos y músculos agradecen lo que haces, no lo que planeas.',
    author: 'Anónimo'
  },
  {
    id: 9,
    text: 'La constancia vence a la motivación: muévete aunque no tengas ganas.',
    author: 'Anónimo'
  },
  {
    id: 10,
    text: 'Entrenar no te quita tiempo; te regala años de vida de calidad.',
    author: 'Anónimo'
  }
]

// Función para obtener una cita aleatoria
function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length)
  return quotes[index]
}

module.exports = {
  quotes,
  getRandomQuote
}
