const express=require('express');

const dotenv=require('dotenv');
const cors=require('cors');

const connectDB=require('./config/db');
const authRoutes=require('./routes/auth.routes.js');

dotenv.config();
const app=express();
//connect to database
connectDB();

//middleware
app.use(express.json());


//routes
app.use("/api/auth", authRoutes);

const PORT=process.env.PORT;
app.listen(PORT,()=>{
  console.log(`Auth service running on port ${PORT}`);
});