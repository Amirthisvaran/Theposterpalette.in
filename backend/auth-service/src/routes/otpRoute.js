const express = require('express')
const { sendOtp, verifyOtp } = require('../controllers/otpController')

const otpRoute = express.Router()

otpRoute.post('/send', sendOtp)
otpRoute.post('/verify', verifyOtp)

module.exports = otpRoute