const nodemailer = require("nodemailer")
const emailConfig = require("../config/email-config")
const emailTemplate = require("../templates/email-template")

// Create a transporter using Gmail
const transporter = nodemailer.createTransport(emailConfig)

/**
 * Send ticket via email
 * @param {Object} ticketData - Ticket information
 * @param {string} recipientEmail - Email address of the recipient
 * @returns {Promise} - Promise resolving to email send result
 */
async function sendTicketEmail(ticketData, recipientEmail) {
  try {
    // Generate email content using the template
    const { subject, html } = emailTemplate.generateTicketEmail(ticketData)

    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: recipientEmail,
      subject: subject,
      html: html,
      attachments: [
        {
          filename: `ticket-${ticketData.bookingId}.pdf`,
          path: ticketData.pdfPath, // Path to the generated PDF ticket
          contentType: "application/pdf",
        },
      ],
    }

    // Send email
    const info = await transporter.sendMail(mailOptions)
    console.log("Email sent successfully:", info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error("Error sending email:", error)
    return { success: false, error: error.message }
  }
}

module.exports = {
  sendTicketEmail,
}

