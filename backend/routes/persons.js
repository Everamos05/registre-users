import express from 'express'
import { pool } from '../db.js'
import multer from 'multer'

const router = express.Router()
const upload = multer({ dest: 'uploads/' })

// Crear persona
router.post('/', upload.single('photo'), async (req, res) => {
  try {
    const { first_name, last_name, birth_date, age, profession, address, phone } = req.body
    const photo_url = req.file ? `/uploads/${req.file.filename}` : null

    const result = await pool.query(
      `INSERT INTO persons (first_name, last_name, birth_date, age, profession, address, phone, photo_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [first_name, last_name, birth_date, age, profession, address, phone, photo_url]
    )

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al guardar persona' })
  }
})

// Listar personas
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM persons ORDER BY created_at DESC')
    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al listar personas' })
  }
})

export default router
