const mongoose=require('mongoose');

const IncidentSchema=new mongoose.Schema({
    title:String,

    description:String,
    severity:{
        type:String,
        enum:["low","medium","high","critical"],
        default:"low"
    },
    status:{
        type:String,
        enum:["open","investigating","resolved"],
        default:"open"
    },
    reportedBy:String,
    assignedTo:String

},{timestamps:true});

module.exports=mongoose.model("Incident",IncidentSchema);