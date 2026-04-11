require('./src/config/env')
const app = require('./src/app')

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`User-Service is running on port: ${PORT}`)
})