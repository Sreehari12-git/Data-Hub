const express = require("express")
const cors = require("cors")
require("dotenv").config();

const app = express();

app.use(cors());
//Converts incoming JSON data into JavaScript object
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is working");
})

app.listen(5000, () => {
    console.log("Server running on port 5000");
})


