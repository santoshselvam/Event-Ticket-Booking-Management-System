const path = require("path")
const fs = require("fs")
const emailService = require("../services/email-service")

/**
 * Send ticket via email after generation
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function sendTicket(req, res) {
  try {
    const { bookingId, customerEmail } = req.body

    // Assuming the ticket PDF is already generated and stored
    // You would need to adapt this to your actual PDF generation logic
    const pdfPath = path.join(__dirname, `../generated-tickets/ticket-${bookingId}.pdf`)

    // Check if PDF exists
    if (!fs.existsSync(pdfPath)) {
      return res.status(404).json({ success: false, message: "Ticket PDF not found" })
    }

    // Get booking details from database
    // This is a placeholder - replace with your actual database query
    const ticketData = await getBookingDetails(bookingId)

    // Add PDF path to ticket data
    ticketData.pdfPath = pdfPath

    // Send email with ticket
    const emailResult = await emailService.sendTicketEmail(ticketData, customerEmail)

    if (emailResult.success) {
      res.status(200).json({
        success: true,
        message: "Ticket sent successfully",
        messageId: emailResult.messageId,
      })
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to send ticket email",
        error: emailResult.error,
      })
    }
  } catch (error) {
    console.error("Error in sendTicket controller:", error)
    res.status(500).json({ success: false, message: error.message })
  }
}

/**
 * Get booking details from database
 * @param {string} bookingId - Booking ID
 * @returns {Promise<Object>} - Booking details
 */
async function getBookingDetails(bookingId) {
  // Replace this with your actual database query
  // Example using MySQL:

  // const mysql = require('mysql2/promise');
  // const connection = await mysql.createConnection({
  //   host: 'localhost',
  //   user: 'your_user',
  //   password: 'your_password',
  //   database: 'your_database'
  // });

  // const [rows] = await connection.execute(
  //   'SELECT * FROM bookings WHERE booking_id = ?',
  //   [bookingId]
  // );

  // await connection.end();
  // return rows[0];

  // For now, return mock data
  return {
    bookingId: bookingId,
    customerName: "John Doe",
    eventName: "Music Concert",
    eventDate: "2023-12-15",
    eventTime: "19:00",
    seatDetails: "A12, A13",
    pdfPath: "", // Will be set in the controller
  }
}

module.exports = {
  sendTicket,
}

