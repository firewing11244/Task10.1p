const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const sgMail = require("@sendgrid/mail");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL;

// Middleware
app.use(cors()); // allow React frontend to connect
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: "Invalid email" });
  }

  const msg = {
    to: email,
    from: FROM_EMAIL,
    subject: "Welcome to DEV@Deakin 🎉",
    text: "Thanks for subscribing!",
    html: "<h2>Welcome to DEV@Deakin 🎉</h2><p>You’re subscribed!</p>",
  };

  try {
    await sgMail.send(msg);
    res.json({ ok: true, message: "Welcome email sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "Failed to send email" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
