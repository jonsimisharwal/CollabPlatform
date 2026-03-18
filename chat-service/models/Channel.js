const mongoose=require('mongoose');
const channelSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    members:[
        {
            type:String
        }
    ],

    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports= mongoose.model("channel", channelSchema);