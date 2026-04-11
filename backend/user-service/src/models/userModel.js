const mongoose = require('mongoose')
const { v4: uuid } = require('uuid')

const userSchema = new mongoose.Schema({
    userId: { 
        type: String, 
        required: true, 
        default: true, 
        unique: true 
    },
    name: { type: String, required: true }
})