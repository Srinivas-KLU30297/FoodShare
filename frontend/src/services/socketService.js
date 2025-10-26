import { io } from 'socket.io-client'

let socket = null

export const connectSocket = () => {
  if (!socket) {
    socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      transports: ['websocket'],
      upgrade: false
    })

    socket.on('connect', () => {
      console.log('✅ Socket connected')
    })

    socket.on('disconnect', () => {
      console.log('❌ Socket disconnected')
    })
  }
  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const joinDonorRoom = (donorId) => {
  if (socket) {
    socket.emit('joinDonorRoom', donorId)
  }
}

export const onNewDonation = (callback) => {
  if (socket) {
    socket.on('newDonation', callback)
  }
}

export const offNewDonation = () => {
  if (socket) {
    socket.off('newDonation')
  }
}

export const onDonationClaimed = (donorId, callback) => {
  if (socket) {
    socket.on(`donationClaimed:${donorId}`, callback)
  }
}

export const offDonationClaimed = (donorId) => {
  if (socket) {
    socket.off(`donationClaimed:${donorId}`)
  }
}

export const getSocket = () => socket
