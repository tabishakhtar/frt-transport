import mongoose from 'mongoose';
const inquirySchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  company:{type:String,trim:true,maxlength:120,default:''},
  email:{type:String,required:true,trim:true,lowercase:true,maxlength:160},
  phone:{type:String,required:true,trim:true,maxlength:40},
  service:{type:String,required:true,trim:true,maxlength:100},
  message:{type:String,required:true,trim:true,minlength:10,maxlength:3000},
  status:{type:String,enum:['New','Contacted','Qualified','Closed'],default:'New'}
},{timestamps:true});
export default mongoose.model('Inquiry',inquirySchema);
