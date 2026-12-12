import express from 'express'
import User from '../models/User.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const donors = await User.find({ role: 'donor' }).select('-password')
    res.json(donors)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router