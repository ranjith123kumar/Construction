const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, maxlength: 15 },
    email: { type: String, required: true, lowercase: true, index: true },
    phone: { type: Number, trim: true },
    distance: { type: Number, min: 0, default: 0 },
    freight: { type: String },
    load: { type: Number },
    message: { type: String }
}, { collection: "User" });

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;


