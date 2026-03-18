const express= require('express');
const router= express.Router();

const { createChannel, getChannel,getMessages} = require("../controllers/messageController");

const authMiddleware= require("../middleware/authMiddleware");

router.post("/channels",authMiddleware,createChannel);
router.get("/channels",authMiddleware,getChannel);
router.get("/messgaes/:channelId",authMiddleware,getMessages);

module.exports= router;