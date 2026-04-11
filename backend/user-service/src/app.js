const express = require('express')
const connectDB = require('./config/db')
const corsMiddleware = require('./config/corsConfig')

const app = express()

// DB Connection
connectDB()

// Middlewares
app.use(corsMiddleware)
app.use(express.json())

// Health check
app.get("/", (req, res) => {
    res.send("User-Service Working!")
})

// Routes

module.exports = app