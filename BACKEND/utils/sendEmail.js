const nodemailer = require('nodemailer');

const sendEmail = async (options) => {

    let transporter = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "a3f1fa3616f71b",
            pass: "72708ec9d136ef"
        }
    });

    const message = {
        from: "Private Person <from@example.com>",
        to: options.email,
        subject: options.subject,
        html: options.html || `<p>${options.message}</p>`,
        attachments: options.attachments || []
    }

    await transporter.sendMail(message);

}

module.exports = sendEmail;