const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route
app.post("/send-email", async (req, res) => {
    const { name, email, message } = req.body;

    try {
        // Create transporter (use Gmail or any email)
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "your-email@gmail.com",
                pass: "your-app-password"
            }
        });

        const mailOptions = {
            from: email,
            to: "your-email@gmail.com",
            subject: `Portfolio Message from ${name}`,
            text: message
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({ message: "Email sent successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error sending email", error });
    }
});

// Start server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});