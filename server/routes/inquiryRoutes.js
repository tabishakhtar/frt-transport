import express from 'express';
import Inquiry from '../models/Inquiry.js';
const router=express.Router();
router.post('/',async(req,res)=>{
  try{
    const {name,company,email,phone,service,message}=req.body;
    if(!name||!email||!phone||!service||!message) return res.status(400).json({message:'Please complete all required fields'});
    if(!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({message:'Please provide a valid email address'});
    if(String(message).trim().length<10) return res.status(400).json({message:'Please provide more detail about your project'});
    const inquiry=await Inquiry.create({name,company,email,phone,service,message});
    res.status(201).json({message:'Inquiry received',id:inquiry._id});
  }catch(err){res.status(500).json({message:'Could not save inquiry'});}
});
export default router;
