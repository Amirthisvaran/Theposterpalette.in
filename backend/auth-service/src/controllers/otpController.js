const Auth = require('../models/authModel')
const { generateOTP, sendOTPEmail } = require('../service/otpService')

async function sendOtp(req, res) {
    try {
        const { email } = req.body

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            })
        }

        const normalizedEmail = email.toLowerCase().trim()

        const user = await Auth.findOne({ email: normalizedEmail })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found, Can't send OTP!"
            })
        }

        const otp = generateOTP()

        await Auth.findOneAndUpdate(
            { email },
            {
                otp,
                otpExpiresAt: Date.now() + 5 * 60 * 1000
            }
        )

        await sendOTPEmail(email, otp)

        return res.json({
            success: true,
            message: "OTP sent successfully"
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        })
    }
}
async function verifyOtp(req, res) {
    try {
        const { email } = req.body

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            })
        }

        const user = await Auth.findOne({ email })

        if (!user || !user.otp) {
            return res.status(400).json({
                success: false,
                message: "OTP not found"
            })
        }

        if (user.otpExpiresAt < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "OTP expired"
            })
        }

        if (user.otp !== otp) {
            user.otpAttempts += 1
            await user.save()

            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            })
        }

        user.otp = null
        user.otpExpiresAt = null
        user.otpAttempts = 0

        await user.save()

        return res.status(200).json({
            success: true,
            message: "OTP verified!"
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error!",
            error: error.message
        })
    }
}

module.exports = { sendOtp, verifyOtp }