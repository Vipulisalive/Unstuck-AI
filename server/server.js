const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();
console.log(process.env.GROQ_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());

app.post("/unstuck", (req, res) => {

    const userMessage = req.body.message;

    console.log("User message:", userMessage);

    res.json({
        reply: "Start with a 5 minute task. Open your laptop and solve one easy problem."
    });

});

app.listen(5000, () => {
    console.log("AI server running on port 5000");
});