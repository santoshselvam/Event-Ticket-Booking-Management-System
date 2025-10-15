// Email configuration for Gmail
const emailConfig = {
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // Your Gmail address
      pass: process.env.EMAIL_PASSWORD, // Your Gmail password or app password
    },
  }
  
  module.exports = emailConfig
  
  