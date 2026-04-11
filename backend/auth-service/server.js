require('./src/config/env')
const app = require('./src/app')

const PORT = process.env.PORT || 5001

app.listen(PORT, () => {
    console.log(`Auth-Service is running on port: ${PORT}`)
})