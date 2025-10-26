export const setupSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 User connected: ${socket.id}`)
    
    // Join user-specific room
    socket.on('join', (room) => {
      socket.join(room)
      console.log(`📍 User joined room: ${room}`)
    })
    
    // Handle chat messages
    socket.on('chatMessage', (data) => {
      io.to(`chat_${data.chatId}`).emit('newMessage', data)
    })
    
    // Handle claim notifications
    socket.on('claimFood', (data) => {
      io.to(`user_${data.donorId}`).emit('newClaim', {
        message: `New claim from ${data.receiverName}`,
        claimId: data.claimId
      })
    })
    
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.id}`)
    })
  })
}
