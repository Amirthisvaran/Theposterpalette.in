const env = require('dotenv')

const environment = process.env.NODE_ENV || "development"

env.config({
    path: `.env.${environment}`
})

console.log(`Loaded environment: ${environment}`)