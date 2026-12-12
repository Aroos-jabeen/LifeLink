import express from 'express'
import bcrypt from 'bcryptjs'
import User from './models/User.js'

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, bloodGroup, city, phone } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }

    const exists = await User.findOne({ email })
    if (exists) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    const hashed = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashed,
      role,
      bloodGroup,
      city,
      phone,
    })

    res.status(201).json({ message: 'Account created', userId: user._id })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router