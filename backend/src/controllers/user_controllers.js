const mongoose=require("mongoose");
const User=require("../Models/user_model");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const crypto=require("crypto");
const http=require("http-status");

module.exports.register = async(req,res)=>{
    const {name,username,password}=req.body;
    try{
        const existinguser=await User.findOne({username});
        if(existinguser){
            return res.json({message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newuser=new User({
            name:name,
            username:username,
            password:hashedPassword
        })
        await newuser.save();
        return res.status(http.status.CREATED).json({message:"user Registred"})
    }catch(err){
        return res.json({message:`Something went wrong ${err}`});
    }
}


module.exports.Login = async(req,res)=>{
    console.log(req.body);
    const {username,password}=req.body;
    try{
      const isuser=await User.findOne({username});
    if(!isuser){
       return res.json({message:`${username} user not exists`});
    }
    const userpassword=isuser.password;
    const ispassword= await bcrypt.compare(password,userpassword);
    if(ispassword){
        let token=crypto.randomBytes(20).toString("hex");
        isuser.token = token;
        await isuser.save();
        return res.status(http.status.FOUND).json({token:token})
    } 
    return res.status(401).json({message:"Invalid credentials"})
    }catch(err){
        return res.status(500).json({message:`Something went wrong ${err}`});
    }
    


}
