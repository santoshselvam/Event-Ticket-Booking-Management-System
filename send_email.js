const fs = require('fs');
const nodemailer = require('nodemailer');
const path = require('path');
const chokidar = require('chokidar');

// Gmail transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com',      // Replace with your Gmail
        pass: 'your-app-password'          // Replace with your Gmail App Password
    }
});

const pdfFolder = path.join(__dirname, 'pdfs');
console.log(`Watching for PDFs in: ${pdfFolder}`);

chokidar.watch(pdfFolder, { persistent: true })
    .on('add', (filePath) => {
        console.log(`New PDF detected: ${filePath}`);
        
        const email = "recipient@example.com";  // Replace with the recipient's email

        const mailOptions = {
            from: 'your-email@gmail.com',
            to: email,
            subject: 'Your Event Ticket',
            text: 'Please find your event ticket attached.',
            attachments: [
                {
                    filename: path.basename(filePath),
                    path: filePath
                }
            ]
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Error sending email:', error);
            } else {
                console.log('Email sent:', info.response);
            }
        });
    });
