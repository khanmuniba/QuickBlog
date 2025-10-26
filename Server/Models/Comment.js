import { timeStamp } from 'console';
import mongoose from 'mongoose'
import { type } from 'os';

const commentSchema=mongoose.Schema({
    blog:{type:mongoose.Schema.Types.ObjectId,ref:'blog',required:true},
    name:{type:String,required:true},
    content:{type:String,required:true},
    isApproved:{type:Boolean,default:false}

},{timeStamps:true});

const Comment=mongoose.model('Comment',commentSchema)

export default Comment;