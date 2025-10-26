import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

export const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Food Share" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    })
    console.log('✅ Email sent:', info.messageId)
    return true
  } catch (error) {
    console.error('❌ Email error:', error)
    return false
  }
}
