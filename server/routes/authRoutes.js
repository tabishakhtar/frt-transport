import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
const router=express.Router();
router.post('/login',async(req,res)=>{
  try{
    const {email,password}=req.body;
    const admin=await Admin.findOne({email:String(email||'').toLowerCase()});
    if(!admin||!(await bcrypt.compare(password||'',admin.password))) return res.status(401).json({message:'Invalid email or password'});
    const token=jwt.sign({id:admin._id,email:admin.email},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'1d'});
    res.json({token,admin:{email:admin.email}});
  }catch{res.status(500).json({message:'Login failed'});}
});
export default router;
