const userModel = require("../models/userModel");
const generateMessage = require("../utils/generateMessage");
const mail = require("../utils/mailService");

//  Register new user + send message
const registerUser = async (req, res) => {
    try {
        const { name, email, phone, distance, freight, load } = req.body;

        // Already user irukura check
        const existUser = await userModel.findOne({ email });
        if (existUser) {
            return res.status(400).send({ message: "User already exists with this email" });
        }

        // Generate message
        const message = generateMessage();

        // Create new user
        const newUser = new userModel({
            name,
            email,
            phone,
            distance,
            freight,
            load,
            message
        });
        await newUser.save();

        // Send email
        await mail(email, message);

        return res.status(201).send({ message: "User registered successfully, mail sent" });

    } catch (error) {
        return res.status(500).send({ message: error.message || "Error while registering user" });
    }
};

//  Send message again to existing user
const sentDetails = async (req, res) => {
    try {
        const { email } = req.body;
        const existUser = await userModel.findOne({ email });

        if (!existUser) {
            return res.status(404).send({ message: "User not found" });
        }

        const message = generateMessage();
        existUser.message = message;
        await existUser.save();

        await mail(email, message);
        return res.status(200).send({ message: "Message sent successfully" });

    } catch (error) {
        return res.status(500).send({
            message: error.message || "Error while sending email"
        });
    }
};

const UserControl = { registerUser, sentDetails };
module.exports = UserControl;
