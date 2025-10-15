        const Inquiry = require('../models/Inquiry');
        const nodemailer = require('nodemailer');

        exports.submit = async (req, res) => {
          try {
            const inquiry = await Inquiry.create(req.body);

            // send email notification (if EMAIL_USER and EMAIL_PASS are set)
            if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
              const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
              });

              const mailOptions = {
                from: process.env.EMAIL_USER,
                to: process.env.EMAIL_USER,
                subject: `New Inquiry from ${req.body.name}`,
                text:
`Name: ${req.body.name}
Email: ${req.body.email}
Phone: ${req.body.phone || '-'}
Service: ${req.body.service || '-'}
Message:
${req.body.message || '-'}
`
              };

              await transporter.sendMail(mailOptions);
            }

            res.json({ message: 'Inquiry submitted' });
          } catch (err) {
            res.status(500).json({ message: 'Could not submit inquiry', error: err.message });
          }
        };
