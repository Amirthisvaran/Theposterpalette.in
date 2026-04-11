const mongoose = require('mongoose')

const MONGODB_URL= process.env.MONGODB_URL

const connectDB = async () => {
    try {
        if(!MONGODB_URL) {
            throw new Error("MONGODB_URL is missing in environmental variable!")
        }

        await mongoose.connect(`${MONGODB_URL}/user-service`)

        console.log("User-Service DB Connected!")
    } catch (error) {
        console.error(`User-Servic DB Connection Error: ${error.message}`)
        process.exit(1)
    }
}

module.exports = connectDB