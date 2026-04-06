const Auth = require("../models/authModel")
const bcrypt = require('bcrypt')
const JWT = require("jsonwebtoken")
const { validateEmail, validatePassword, validatePhone } = require('../utils/validation')
const { generateTokens, generateAccessToken } = require('../utils/generateToken')

async function register(req, res) {
    try {
        const { name, email, password, phone, role, adminSecret } = req.body

        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields!"
            })
        }

        const normalizedEmail = email.toLowerCase().trim()

        const user = await Auth.findOne({ email: normalizedEmail })

        if(user) {
            return res.status(400).json({
                success: false,
                message: "User already exists!"
            })
        }

        const emailError = validateEmail(normalizedEmail)
        if (emailError) {
            return res.status(400).json({
                success: false,
                message: emailError
            })
        }

        const isPassword = validatePassword(password)
        if (!isPassword.valid) {
            return res.status(400).json({
                success: false,
                message: isPassword.message
            })
        }

        const phoneError = validatePhone(phone)
        if (phoneError) {
            return res.status(400).json({
                success: false,
                message: phoneError
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        let userRole = "customer"

        if (role === "admin") {
            if (adminSecret !== process.env.ADMIN_SECRET) {
                return res.status(403).json({
                    success: false,
                    message: "Invalid admin secret!"
                })
            }
            userRole = "admin"
        }

        await Auth.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            phone,
            role: userRole
        })

        return res.status(201).json({
            success: true,
            message: "User created!"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        })
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password is required!"
            })
        }

        const normalizedEmail = email.toLowerCase().trim()

        const user = await Auth.findOne({ email: normalizedEmail })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!"
            })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials!"
            })
        }

        const { accessToken, refreshToken } = generateTokens(user)

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: 15 * 60 * 1000
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: 7 * 24 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "Login successful!"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        })
    }
}

async function refreshToken(req, res) {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token missing"
            })
        }

        const decoded = JWT.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET
        )

        const newAccessToken = generateAccessToken({
            userId: decoded.userId,
            role: decoded.role
        })

        res.cookie("accessToken", newAccessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: 15 * 60 * 1000
        })

        return res.json({
            success: true,
            message: "Access token refreshed"
        })
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: "Invalid refresh token"
        })
    }
}

async function resetPassword(req, res) {
    try {
        const { email, newPassword } = req.body

        if (!email || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Email and new password are required!"
            })
        }

        const normalizedEmail = email.toLowerCase().trim()

        const user = await Auth.findOne({ email: normalizedEmail })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!"
            })
        }

        const passwordCheck = validatePassword(newPassword)

        if (!passwordCheck.valid) {
            return res.status(400).json({
                success: false,
                message: passwordCheck.message
            })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)

        user.password = hashedPassword

        await user.save()

        return res.status(200).json({
            success: true,
            message: "Password reset successful"
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        })
    }
}

async function logout(req, res) {
    res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: "Lax"
    })
    res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "Lax"
    })

    return res.json({
        success: true,
        message: "Logged out successfully"
    })
}

module.exports = { register, login, refreshToken, resetPassword, logout }