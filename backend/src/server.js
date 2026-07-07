import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import { connectDB } from './config/db.js'
import notesRoutes from './routes/notesRoutes.js'
import rateLimiter from './middleware/ratelimiter.js'

dotenv.config() 

const app = express()
const PORT = process.env.PORT || 5001

app.use(cors({
  origin : "http://localhost:5173",
}))
app.use(rateLimiter)

app.use(express.json())
app.use("/api/notes", notesRoutes)

app.get("/", (req, res) => {
    res.send("this server is running")
})

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`the server is running on http://localhost:${PORT}`)
  })
})

