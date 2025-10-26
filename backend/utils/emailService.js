import { sendEmail } from '../config/email.js'

export const sendOTPEmail = async (email, otp, purpose) => {
  const subject = purpose === 'login' ? 'Your Login OTP' : 'Password Reset OTP'
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #10b981;">Food Share</h2>
      <h3>${subject}</h3>
      <p>Your OTP code is:</p>
      <div style="background: #f3f4f6; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px;">
        ${otp}
      </div>
      <p>This code will expire in 10 minutes.</p>
      <p>If you didn't request this, please ignore this email.</p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 12px;">Food Share - Fighting Food Waste Together</p>
    </div>
  `
  return await sendEmail(email, subject, html)
}

export const sendWelcomeEmail = async (email, name) => {
  const subject = 'Welcome to Food Share!'
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #10b981;">Welcome to Food Share! 🍲</h2>
      <p>Hi ${name},</p>
      <p>Thank you for joining our mission to reduce food waste and help those in need.</p>
      <p>You can now:</p>
      <ul>
        <li>Donate surplus food</li>
        <li>Find food donations near you</li>
        <li>Track your environmental impact</li>
      </ul>
      <p>Let's make a difference together!</p>
      <hr style="margin: 30px 0;">
      <p style="color: #6b7280; font-size: 12px;">Food Share Team</p>
    </div>
  `
  return await sendEmail(email, subject, html)
}
