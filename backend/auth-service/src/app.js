const express = require('express')
const connectDB = require('./config/db')
const corsMiddleware = require('./config/corsConfig')
const authRoute = require('./routes/authRoute')
const otpRoute = require('./routes/otpRoute')

const app = express()

// DB Connection
connectDB()

// Middlewares
app.use(corsMiddleware)
app.use(express.json())

// Health check
app.get("/", (req, res) => {
    res.send("Auth-Service Working!")
})

// Routes
app.use('/api/auth', authRoute)
app.use('/api/otp',otpRoute)

module.exports = app