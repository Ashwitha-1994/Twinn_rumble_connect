require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

// Health Check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Twinn Rumble Backend Running"
    });
});

// Routes
const rumbleRoutes = require("./routes/rumbleRoutes");

app.use("/api/rumble", rumbleRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});