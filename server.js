
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root", // Change if you have a different MySQL username
  password: "admin", // Add your MySQL password
  database: "event_ticket_booking",
});

db.connect((err) => {
  if (err) {
    console.error("Database Connection Failed:", err);
  } else {
    console.log("Connected to MySQL Database");
  }
});

// Register User
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO admin (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "User registered successfully!" });
    }
  );
});

// Login User
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM admin WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(401).json({ message: "User not found" });

    const user = results[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user.id }, "secret_key", { expiresIn: "1h" });
    res.json({ message: "Login successful", token });
  });
});

const { exec } = require("child_process");

// API to send WhatsApp message when user books a ticket
app.post("/send-ticket", (req, res) => {
  const { phone, event, seat, date, location } = req.body;

  if (!phone || !event || !seat || !date || !location) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Construct the command to run the Python script
  const command = `python send_whatsapp.py ${phone} "${event}" "${seat}" "${date}" "${location}"`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error: ${error.message}`);
      return res.status(500).json({ error: "Failed to send WhatsApp message" });
    }
    if (stderr) {
      console.error(`stderr: ${stderr}`);
      return res.status(500).json({ error: "Error in Python script execution" });
    }
    console.log(`stdout: ${stdout}`);
    res.json({ message: "WhatsApp message sent successfully!" });
  });
});


app.listen(3000, () => console.log("Server running on port 3000"));


