require("dotenv").config();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas Connected Successfully!");
        process.exit(0);
    })
    .catch((error) => {
        console.log("Connection Failed:", error.message);
        process.exit(1);
    });