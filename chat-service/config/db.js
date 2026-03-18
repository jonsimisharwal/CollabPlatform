const mongoose=require('mongoose');

const connectDB= async(req,res)=>{
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected -Chat service");

    }catch(error){
        console.error("DB ERROR:", error.message);
        process.exit(1);
    }
};

module.exports= connectDB;