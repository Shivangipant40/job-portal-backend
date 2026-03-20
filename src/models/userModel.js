import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String,required:true,trim:true},
    email:{type:String,required:true,unique:true,trim:true,lowercase:true},
    password:{type:String,required:true},
    phone:{type:String,required:true,unique:true},
    role:{type:String,enum:["employee","employer"],default:"employee"},
    isVerified:{type:Boolean,default:false},
    otp:{type:String,default:null},

    appliedJobs: [{type: mongoose.Schema.Types.ObjectId, ref: "Jobs"}],
    createdJobs: [{type: mongoose.Schema.Types.ObjectId, ref: "Jobs"}],
    savedJobs: [{type: mongoose.Schema.Types.ObjectId, ref: "Jobs"}],

    profile:{
        type: String, 
        default: "https://cdn.vectorstock.com/i/500p/06/32/social-network-default-profile-picture-avatar-icon-vector-57120632.jpg"
    },
    resume:{
        type: String
    },

},{timestamps:true})

export const User = mongoose.model("User",userSchema)