const mongoose=require('mongoose');

const TaskSchema=new mongoose.Schema({
    title:String,
    description: String,
    status:{
        type:String,
        enum:["todo","in-progress","done"],
        default:"todo",
    },
    priority:{
        type:String,
        enum:["low","medium","high"],
        default:"medium"
    },
    assignedTo:String,
    createdBy:String
},{ timestamps:true});
module.exports=mongoose.model("Task",TaskSchema);