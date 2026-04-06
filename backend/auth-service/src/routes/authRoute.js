const express = require('express')
const { register, login, refreshToken, resetPassword, logout } = require('../controllers/authController')

const authRoute = express.Router()

authRoute.post('/register', register)
authRoute.post('/login', login)
authRoute.post('/generate/refreshtoken', refreshToken)
authRoute.post('/resetpassword', resetPassword)
authRoute.post('/logout', logout)

module.exports = authRoute