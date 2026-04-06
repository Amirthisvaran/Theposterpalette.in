const JWT = require('jsonwebtoken')

const generateAccessToken = (payload) => {
    return JWT.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRE || "15m"
    })
}

const generateRefreshToken = (payload) => {
    return JWT.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRE || "7d"
    })
}

const generateTokens = (user) => {
    const payload = {
        userId: user.userId,
        role: user.role
    }

    return {
        accessToken: generateAccessToken(payload),
        refreshToken: generateRefreshToken(payload)
    }
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    generateTokens
}