import nodemailer from "nodemailer"
import { ENV } from "../config/env.js"

const transporter = nodemailer.createTransport({
    service: "gmail", // Shortcut for Gmail's SMTP settings - see Well-Known Services
    auth: {
        type: "OAuth2",
        user: ENV.GOOGLE_NODEMAILER_USER,
        clientId: ENV.GOOGLE_NODEMAILER_CLIENT_ID,
        clientSecret: ENV.GOOGLE_NODEMAILER_SECRET,
        refreshToken: ENV.GOOGLE_NODEMAILER_REFRESH_TOKEN,
    },
});

transporter.verify()
    .then((res) => { console.log("Ready To Sending Email") })
    .catch((err) => console.error("Failed To Sending Email", err));

export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const info = await transporter.sendMail({
            from: ENV.GOOGLE_NODEMAILER_USER, // sender address
            to: to, // list of recipients
            subject: subject, // subject line
            text: text, // plain text body
            html: html, // HTML body
        });

        console.log("Message sent: %s", info.messageId);
        console.log("Message sent: %s", to);
        // Preview URL is only available when using an Ethereal test account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}
