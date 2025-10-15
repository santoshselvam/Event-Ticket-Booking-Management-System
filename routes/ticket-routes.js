const express = require("express")
const router = express.Router()
const ticketController = require("../controllers/ticket-controller")

// Route to send ticket via email
router.post("/send-ticket", ticketController.sendTicket)

module.exports = router

