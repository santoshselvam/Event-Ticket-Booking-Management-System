const express = require('express');
const bodyParser = require('body-parser');
const PDFDocument = require('pdfkit');
const sendTicketEmail = require('./emailsender');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = 4000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));  // Serve HTML form

// Route to display the form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Route to generate PDF and send email
app.post('/send-ticket', async (req, res) => {
    const { name, email, event, seat, date, location, price } = req.body;

    try {
        // ✅ Generate PDF in memory (no file saved)
        const pdfBuffer = await generateTicketPDF({
            name,
            event,
            seat,
            date,
            location,
            price
        });

        // ✅ Send email with PDF attachment
        await sendTicketEmail(email, pdfBuffer);
        
        res.status(200).send('✅ Ticket sent successfully!');
    } catch (error) {
        console.error('❌ Error:', error);
        res.status(500).send('❌ Failed to send ticket');
    }
});

// Function to generate PDF as buffer
const generateTicketPDF = (data) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        const buffers = [];

        doc.on('data', (chunk) => buffers.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        doc.on('error', (error) => reject(error));

        // PDF content
        doc.fontSize(20).text('Event Ticket', { align: 'center' });
        doc.moveDown();
        doc.fontSize(14).text(`Name: ${data.name}`);
        doc.text(`Event: ${data.event}`);
        doc.text(`Seat: ${data.seat}`);
        doc.text(`Date: ${data.date}`);
        doc.text(`Location: ${data.location}`);
        doc.text(`Price: $${data.price}`);
        doc.end();
    });
};

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
