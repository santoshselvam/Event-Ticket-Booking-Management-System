// This is an example of how to integrate with your existing code
// Assuming you have a function that generates tickets

async function generateTicket(bookingData) {
    // Your existing code to generate PDF ticket
    // ...
  
    // After generating the PDF, send it via email
    try {
      const response = await fetch("/api/tickets/send-ticket", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId: bookingData.bookingId,
          customerEmail: bookingData.email,
        }),
      })
  
      const result = await response.json()
  
      if (result.success) {
        console.log("Ticket sent successfully via email")
        // Show success message to user
      } else {
        console.error("Failed to send ticket via email:", result.message)
        // Show error message to user
      }
    } catch (error) {
      console.error("Error sending ticket:", error)
      // Show error message to user
    }
  }
  
  