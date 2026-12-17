import express from 'express';
import Inquiry from '../models/Inquiry.js';
import protect from '../middleware/auth.js';
const router=express.Router();
router.use(protect);
router.get('/inquiries',async(req,res)=>{
  try{const inquiries=await Inquiry.find().sort({createdAt:-1}).limit(300).lean();res.json({inquiries});}
  catch{res.status(500).json({message:'Could not load inquiries'});}
});
router.patch('/inquiries/:id',async(req,res)=>{
  try{
    const allowed=['New','Contacted','Qualified','Closed'];
    if(!allowed.includes(req.body.status)) return res.status(400).json({message:'Invalid inquiry status'});
    const inquiry=await Inquiry.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true});
    if(!inquiry) return res.status(404).json({message:'Inquiry not found'});
    res.json({inquiry});
  }catch{res.status(400).json({message:'Could not update inquiry'});}
});
export default router;
