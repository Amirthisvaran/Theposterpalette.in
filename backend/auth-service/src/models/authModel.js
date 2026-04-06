const mongoose = require('mongoose')
const { v4: uuid } = require('uuid')

const authSchema = new mongoose.Schema({
    userId: { 
        type: String, 
        required: true, 
        unique: true, 
        default: () => uuid() 
    },
    name: { type: String, required: true, trim: true },
    email: { 
        type: String, 
        unique: true, 
        required: true, 
        lowercase: true,
        trim: true 
    },
    password: { type: String, required: true },
    phone: { type: String, required: true, trim: true },
    role: { 
        type: String,
        required: true,
        enum: ["admin", "customer"],
        default: "customer"
    },
    otp: { type: String },
    otpExpiresAt: { type: Date },
    otpAttempts: { type: Number, default: 0, max: 5}
}, { timestamps: true })

const Auth = mongoose.model("Auth", authSchema)

module.exports = Auth