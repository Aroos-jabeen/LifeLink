import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import authRoutes from './authRoutes.js'
import donorRoutes from './routes/donorRoute.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/donor', donorRoutes)
app.use('/api/donors', donorRoutes)

app.get('/', (req, res) => {
  res.send('LifeLink backend is running')
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(process.env.PORT, () => {
      console.log('Server running on port ' + process.env.PORT)
    })
  })
  .catch((err) => {
    console.log('MongoDB error:', err.message)
  })