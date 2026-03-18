const Message= require('../models/Message');
const channel= require('../models/Channel');

exports.createChannel= async(req,res)=>{
    try{
        const {name,members}= req.body;
        const channe= await channel.create({
            name,
            members,
            createdBy: req.user.userId
        });
        res.status(201).json(channel);
    }catch(error){
        res.status(500).json({messgae:error.message});
    }
};

exports.getChannel =async(req,res)=>{
    try{
        const channels= await channel.find();
        res.json(channels);

    }catch(error){
        res.status(500).json({ message: error.message});
    }
};

exports.getMessages= async(req,res)=>{
    try{
        const {channelId}= req.params;
        const messages= (await Message.find({ channelId})).sort({ timestamp:1});
        res.json(messages);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};