const nodemailer = require("nodemailer");
require("dotenv").config();

const user_mail = process.env.MAIL_USER;
const mail_pass_key = process.env.MAIL_PASS_KEY;

const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: user_mail,
        pass: mail_pass_key
    }
});

// Poster + Link send
const mail = async (userMail) => {
    const mailOptions = {
        from: user_mail,
        to: userMail,
        subject: "Welcome to Construction Company",
        html: `
            <div style="text-align: center; font-family: Arial, sans-serif;">
                <h2 style="color:#2c3e50;">Thank You for Contacting Us!</h2>
                <p style="font-size:16px;">We are happy to connect with you. Please check out more details below 👇</p>
                
                <!-- Poster Image -->
                <img src="https://i.ibb.co/0Q5y5t5/construction-poster.jpg" 
                     alt="Construction Poster" 
                     style="max-width:100%; height:auto; border-radius:10px; margin:15px 0;" />

                <!-- Button Link -->
                <p>
                  <a href="https://your-website-link.com" 
                     style="display:inline-block; padding:12px 20px; background:#3498db; 
                            color:white; text-decoration:none; border-radius:8px; font-size:16px;">
                     Visit Our Website
                  </a>
                </p>

                <p style="color:#7f8c8d; font-size:14px;">Best Regards,<br/>Construction Company</p>
            </div>
        `,
    };

    try {
        const info = await transport.sendMail(mailOptions);
        console.log(" Poster Mail sent:", info.response);
        return info;
    } catch (error) {
        console.error(" Error sending email:", error);
        throw error;
    }
};

module.exports = mail;
