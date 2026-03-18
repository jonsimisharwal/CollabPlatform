const User=require('../models/user.models');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

exports.registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        
        const userExists = await User.findOne({email});
        if(userExists) {
            return res.status(400).json({message: "User already exists"});
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // ✅ Token bhi generate karo
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "2d"}
        );

        // ✅ token + user dono return karo
        res.status(201).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch(error) {
        res.status(500).json({message: error.message});
    }
};

exports.loginUser=async(req,res)=>{
    //check user exist
    //if not then invalid email id
    //if exist then res.status(400)
    try{
         const {email,password}=req.body;
         const user=await User.findOne({email});
         if(!user){
            return res.status(400).json({messgae:"Invalid credentials"});

         }
         const isMatch=await bcrypt.compare(password,user.password);
         if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"});
         }
         const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"2d"}
         );

         res.json({
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
         })
    }catch(error){
        res.status(500).json({messgae:error.message});


    }
}

exports.getProfile = async (req, res) => {
  console.log("req.user:", req.user);

  const user = await User.findById(req.user.id).select("-password");

  console.log("user found:", user);

  res.json(user);
}