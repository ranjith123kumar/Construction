const mongoose = require("mongoose");
const server = require("./app");
require("dotenv").config();

const mongodb_url = process.env.MONGOODB_URL;
const port = process.env.PORT || 5000;

mongoose.connect(mongodb_url)
    .then(() => {
        server.listen(port, () => {
            console.log(` Server running on port ${port}`);
        });
        console.log(" MongoDB connected");
    })
    .catch((error) => {
        console.log(" MongoDB connection error:", error);
    });
