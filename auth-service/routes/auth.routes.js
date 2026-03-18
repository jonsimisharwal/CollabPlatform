const express=require('express');
const{ registerUser,loginUser,getProfile}= require('../Controllers/auth.controllers.js');

const authMiddleware=require('../middleware/auth.middleware.js');
const router=express.Router();
router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/profile',authMiddleware,getProfile);


module.exports=router;