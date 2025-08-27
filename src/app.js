const express = require("express");
const http = require("http");
const router = require("./routers/userRoute");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(router);

const server = http.createServer(app);
module.exports = server;
