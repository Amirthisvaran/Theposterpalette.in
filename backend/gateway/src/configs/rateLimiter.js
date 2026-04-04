const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 15,
    message: {
        status: 429,
        message: "Too many requests, Please try again later!"
    },
    standardHeaders: true,
    legacyHeaders: false
})

module.exports = limiter