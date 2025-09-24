const express = require("express");
const qrcode = require("qrcode-terminal");
const { Client, LocalAuth } = require("whatsapp-web.js");
const app = express();
const port = 3000;

let latestQr = "";

const client = new Client({
  authStrategy: new LocalAuth(),
});

// QR CODE GENERATE FOR AUTH
client.on("qr", (qr) => {
  latestQr = qr;
  console.log("✅ New QR received, open http://localhost:3000 to view it.");
});
// When QR Scanned
client.on("ready", () => {
  console.log("✅ WhatsApp client is ready!");
});
// Initialize
client.initialize();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
