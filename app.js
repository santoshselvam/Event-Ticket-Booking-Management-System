// Import your existing server setup
const app = require("./server")
const ticketRoutes = require("./routes/ticket-routes")

// Add the ticket routes
app.use("/api/tickets", ticketRoutes)

// If your server.js doesn't export the app or start the server,
// you might need to start it here
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

