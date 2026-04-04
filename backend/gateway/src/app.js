const express = require('express')
const morgan = require('morgan')
const cookieParser = require('cookie-parser')
const corsMiddleware = require('./configs/corsConfig')
const rateLimit = require('./configs/rateLimiter')
const gatewayRoute = require('./routes/gatewayRoutes')

const app = express()

// Middlewares
app.use(corsMiddleware)
app.use(rateLimit)
app.use(express.json())
app.use(morgan("dev"))
app.use(cookieParser())

// Health check
app.get("/", (req, res) => {
    res.send("Gateway Working!")
})

// Routes
app.use('/api', gatewayRoute)

module.exports = app