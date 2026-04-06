const validateEmail = (email) => {
  if (!email) return "Email is required"

  if (email.includes(" ")) {
    return "Email should not contain spaces"
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!regex.test(email)) {
    return "Invalid email format"
  }

  return null
}

const validatePassword = (password) => {
  if (password.length < 8) return { valid: false, message: "Password must have minimum 8 characters!" };
  if (!/[A-Z]/.test(password)) return { valid: false, message: "Password must include uppercase letter" };
  if (!/[a-z]/.test(password)) return { valid: false, message: "Password must include lowercase letter" };
  if (!/[\W_]/.test(password)) return { valid: false, message: "Password must include special character" };
  
  return { valid: true };
}

const validatePhone = (phone) => {
  if (!phone) return "Phone number is required"

  if (!/^(?:\+91|91)/.test(phone)) {
    return "Phone number must start with +91 or 91"
  }

  const number = phone.replace(/^(?:\+91|91)/, "")

  if (!/^\d{10}$/.test(number)) {
    return "Phone number must have exactly 10 digits after country code"
  }

  if (!/^[6-9]/.test(number)) {
    return "Phone number must start with digits 6-9"
  }

  return null
}

module.exports = { validateEmail, validatePassword, validatePhone }