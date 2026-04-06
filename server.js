const express = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(express.json());

// EMAIL API ROUTE
app.post('/send-email', async (req, res) => {
  //  console.log('Received /send-email request', req.body);
  try {
    const { mailOptions } = req.body; // ✅ FIX

    if (!mailOptions) {
      return res.status(400).json({ error: 'Missing mailOptions' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });

    const info = await transporter.sendMail(mailOptions);

    res.status(200).json({
      message: 'Email sent successfully',
      info
    });

  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({
      error: error.message
    });
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Email service running on port ${PORT}`);
});