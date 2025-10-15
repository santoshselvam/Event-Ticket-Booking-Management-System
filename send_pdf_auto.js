const chokidar = require('chokidar');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// ✅ Gmail credentials from .env
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS
    }
});

// ✅ Folder to watch for PDFs (change this path according to your PDF save location)
const pdfFolder = path.join(__dirname, 'pdfs'); 

// ✅ Watch for new PDF files
const watcher = chokidar.watch(pdfFolder, { persistent: true });

watcher.on('add', (filePath) => {
    console.log(`New PDF detected: ${filePath}`);

    // ✅ Extract the PDF file name
    const fileName = path.basename(filePath);

    // ✅ Send the PDF via Gmail
    const mailOptions = {
        from: process.env.GMAIL_USER,
        to: 'user_email@gmail.com',  // Replace with the user's email
        subject: 'Your Event Ticket 🎟️',
        text: 'Thank you for booking your event ticket! Please find your ticket attached.',
        attachments: [
            {
                filename: fileName,
                path: filePath
            }
        ]
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
        } else {
            console.log('Email sent successfully:', info.response);

            // ✅ (Optional) Delete the PDF after sending
            fs.unlink(filePath, (err) => {
                if (err) console.error('Error deleting PDF:', err);
                else console.log(`Deleted PDF: ${filePath}`);
            });
        }
    });
});

console.log(`Watching for PDFs in: ${pdfFolder}`);
