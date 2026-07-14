const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/test", (req, res) => {
    res.send("Hello World");
})

app.get("/view-all", (req, res) => {
    res.send("View all");
})


app.listen(3000, () => {
    console.log("Server is running on port 3000");
})