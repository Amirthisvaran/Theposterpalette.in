const cors = require('cors')
require('dotenv').config()

const allowedOrigins = [process.env.FRONTEND_URL].filter(Boolean)

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}

module.exports = cors(corsOptions)