import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import personRoutes from './routes/persons.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.use('/api/persons', personRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
