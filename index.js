const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Roblox Saweria Webhook Aktif!");
});

app.post("/saweria", (req, res) => {
    console.log("Donasi Saweria:", req.body);

    res.json({
        success: true,
        message: "Donasi diterima"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Webhook berjalan di port " + PORT);
});
