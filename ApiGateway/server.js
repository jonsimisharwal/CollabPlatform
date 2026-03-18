const express = require('express');
const cors= require('cors');
require('dotenv').config();

const authProxy = require("./routes/authProxy");
const taskProxy= require('./routes/taskProxy');
const chatProxy= require('./routes/chatProxy');

const authMiddleware= require("./middleware/authMiddleware");

const app=express();

app.use(cors({
  origin: "http://localhost:5173",  // ← Vite frontend URL
  credentials: true,
   
}));


app.use('/api/auth',authProxy);
app.use('/api/tasks',authMiddleware,taskProxy);
app.use('/api/incidents', authMiddleware,taskProxy);
app.use('/api/chat',chatProxy);

app.listen(process.env.PORT, ()=>{
    console.log("API Gateway running on port 5000");
});