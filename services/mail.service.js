import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

transporter.verify()
    .then(() => {        
        console.log('Email transporter is ready to send emails');
    }).catch((err) => {
        console.error("Email Transporter verification failed", err)
    })


export async function sendMail({ to, subject, html, text }) {
    try {
        const mailOption = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
            text
        }

        const details = await transporter.sendMail(mailOption);
        console.log("Email sent", details);
        return "Email sent successfully to " + to;
    } catch (error) {
        console.error("Error sending email", error);
    }
}