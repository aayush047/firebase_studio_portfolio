import express from 'express';
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailToMe = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `New message from ${name}`,
    text: message,
  };

  const mailToUser = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Thank you for contacting me!',
    text: `Hi ${name},\n\nThank you for reaching out! I\'ve received your message and will get back to you as soon as possible.\n\nBest regards,\n[Your Name]\n`,
  };

  transporter.sendMail(mailToMe, (error, info) => {
    if (error) {
      return res.status(500).send(error.toString());
    }
    transporter.sendMail(mailToUser, (err, inf) => {
      if (err) {
        return res.status(500).send(err.toString());
      }
      res.status(200).send('Emails sent successfully!');
    });
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
