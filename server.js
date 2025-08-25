const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to serve static files (like index.html, css, etc.)
app.use(express.static(__dirname));

// Route for homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Route for success page (after PayPal payment)
app.get("/success", (req, res) => {
  res.send(`
    <h1>Thank you for your purchase!</h1>
    <p>Your payment was successful. Click below to download your eBook:</p>
    <a href="/download">📥 Download Cipher eBook</a>
  `);
});

// Route to serve the eBook file
app.get("/download", (req, res) => {
  res.download(path.join(__dirname, "Cipher-eBook.pdf"), "Cipher-eBook.pdf");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
