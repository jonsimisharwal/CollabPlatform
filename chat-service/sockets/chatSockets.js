const Message= require("../models/Message");
const {EVENTS} = require("../utils/constants");

module.exports= (io)=>{
    io.on("connection", (socket)=>{
        console.log("User connected:" , socket.id);
        socket.on(EVENTS.JOIN_ROOM, (room)=>{
            socket.join(room);
            console.log(`User joined room: ${room}`);
        });

        socket.on(EVENTS.SEND_MESSAGE, async(data)=>{
            const newMessage= await Message.create({
                senderId: data.senderId,
                channelId:data.channelId,
                message:data.message
            });
            io.to(data.channelId).emit(EVENTS.RECIEVE_MESSAGE,newMessage);
        });

        socket.on("disconnect", ()=>{
            console.log("User disconnected");
        });
    });
};