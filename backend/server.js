// backend/server.js
import express from 'express'
import cors from 'cors'
import personRoutes from './routes/persons.js'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads')) 

app.use('/api/persons', personRoutes)

app.listen(5000, () => {
  console.log('Servidor corriendo en http://localhost:5000')
})
