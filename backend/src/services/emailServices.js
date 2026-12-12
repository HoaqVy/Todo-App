import nodemailer from "nodemailer"

const sendEmail = async ({ to, subject, html }) => {
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_SECURE === "true",

        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    })

    const info = await transporter.sendMail({
        from: `"Todo App" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html,
    });

    return info;
}

export default sendEmail