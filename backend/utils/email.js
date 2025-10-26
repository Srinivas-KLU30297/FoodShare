import nodemailer from 'nodemailer'

export const sendEmail = async (to, subject, text) => {
  try {
    // Create test account if no email configured
    if (!process.env.EMAIL_USER) {
      console.log(`📧 Email would be sent to ${to}: ${text}`)
      return
    }

    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text
    })

    console.log('✅ Email sent successfully')
  } catch (error) {
    console.error('❌ Email error:', error.message)
  }
}
