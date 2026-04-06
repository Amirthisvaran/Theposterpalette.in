require('./src/config/env')
const app = require('./src/app')

const PORT = process.env.PORT || 1000

app.listen(PORT, () => {
    console.log(`Auth-Service is running on port: ${PORT}`)
})