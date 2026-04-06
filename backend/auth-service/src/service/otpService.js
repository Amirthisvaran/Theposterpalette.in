const nodemailer = require("nodemailer")

const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

const sendOTPEmail = async (email, otp) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Your OTP Code for Reset Password",
            html: `
                <h2>Your OTP Code</h2>
                <p>Your OTP is:</p>
                <h1 style="color:blue">${otp}</h1>
                <p>This OTP will expire in 5 minutes.</p>
            `
        }

        await transporter.sendMail(mailOptions)

        console.log("OTP email sent successfully")

    } catch (error) {
        console.error("Error sending email:", error)
        throw new Error("Failed to send OTP email")
    }
}

module.exports = {
    generateOTP,
    sendOTPEmail
}