import { v4 as uuidv4 } from 'uuid'

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export const generateUniqueToken = () => {
  return uuidv4()
}

export const isExpired = (expiryDate) => {
  return new Date() > new Date(expiryDate)
}
