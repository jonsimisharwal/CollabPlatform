require("dotenv").config();

const express= require("express");
const http= require("http");
const cors= require("cors");
const {Server} = require("socket.io");

const connectDB= require("./config/db");
const messageRoutes= require("./routes/messageRoutes");
const chatSocket= require("./sockets/chatSockets");

const app=express();

app.use(express.json());

connectDB();
app.use("/api/chat",messageRoutes);

const server= http.createServer(app);
const io= new Server(server,{
     cors:{
        origin:"*"
     }
});

chatSocket(io);
const PORT= process.env.PORT;

server.listen(PORT, ()=>{
    console.log(`Chat Service running on Port ${PORT}`);
});

