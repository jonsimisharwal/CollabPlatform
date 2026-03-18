const express= require('express');
const connectDb= require('./config/db');
const cors= require('cors');
const taskRoutes= require("./routes/taskRoutes");
const incidentRoutes= require("./routes/incidentRoutes");

require("dotenv").config();

const app=express();

app.use(express.json());

connectDb();

app.use("/api/tasks",taskRoutes);
app.use("/api/incident", incidentRoutes);
app.listen(process.env.PORT,()=>{
    console.log("Task-incident service running");
})