/**
 * Generate HTML email content for ticket
 * @param {Object} ticketData - Ticket information
 * @returns {Object} - Email subject and HTML content
 */
function generateTicketEmail(ticketData) {
    const { customerName, eventName, eventDate, eventTime, seatDetails, bookingId } = ticketData
  
    const subject = `Your Ticket for ${eventName}`
  
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 5px;
          }
          .header {
            background-color: #4CAF50;
            color: white;
            padding: 10px;
            text-align: center;
            border-radius: 5px 5px 0 0;
          }
          .content {
            padding: 20px;
          }
          .ticket-details {
            margin: 20px 0;
            padding: 15px;
            background-color: #f9f9f9;
            border-radius: 5px;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 12px;
            color: #777;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Your Event Ticket</h1>
          </div>
          <div class="content">
            <p>Dear ${customerName},</p>
            <p>Thank you for your booking! Your ticket for <strong>${eventName}</strong> is attached to this email.</p>
            
            <div class="ticket-details">
              <h3>Booking Details:</h3>
              <p><strong>Booking ID:</strong> ${bookingId}</p>
              <p><strong>Event:</strong> ${eventName}</p>
              <p><strong>Date:</strong> ${eventDate}</p>
              <p><strong>Time:</strong> ${eventTime}</p>
              <p><strong>Seat(s):</strong> ${seatDetails}</p>
            </div>
            
            <p>Please find your ticket attached as a PDF. You can either print it or show the digital version at the venue.</p>
            <p>We look forward to seeing you at the event!</p>
            <p>Best regards,<br>Event Ticket Team</p>
          </div>
          <div class="footer">
            <p>This is an automated email. Please do not reply to this message.</p>
          </div>
        </div>
      </body>
      </html>
    `
  
    return { subject, html }
  }
  
  module.exports = {
    generateTicketEmail,
  }
  
  