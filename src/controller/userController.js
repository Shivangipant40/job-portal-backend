
import { User } from "../models/userModel.js";
import { otpTemplate } from "../Templates/otpTemplate.js";
import { customError } from "../Utils/ErrorClass.js"
import { sendEmail } from "../Services/email.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { successHandler } from "../Utils/Success.js";

//register user
  const registerUser = async(req,res)=>{

  const {name,email,password,phone,role} =req.body
  console.log(req.body)
  if(!name || !email || !password || !phone || !role){
    throw new customError(400,"all fields are required");
  }

  //if user already exists

  const existingUser = await User.findOne({email})

  if(existingUser){
    throw new customError(409,"user already exists");
  }

  //creating Random otp

  const OTP = Math.floor(Math.random()*10000 + 10000);

  //hashing password using bcrypt

  const hashPassword = await bcrypt.hash(password,10)

  //now creating user

  const newUser = await User.create({
    name,
    email,
    password:hashPassword,
    phone,
    role,
    otp:OTP,
  })

  //sending email  otp
  
  sendEmail(email,"verify Otp", otpTemplate.replace("{otp}",OTP));
  
  //sending response 
   
  res.status(201).json({status: "success",message:"user created successfully"})
 }

 //verifying otp
 const verifyUser = async(req,res)=>{
  const {email,otp} = req.body

  if(!email || !otp){
  throw new customError(400,"email or otp not found")

  }
  const existingUser = await User.findOne({email})

  if(!existingUser){
    throw new customError(404,"User not found")
  }

  if(existingUser.otp != otp){
    throw new customError(400,"Invalid OTP");
  }

  existingUser.otp =null;
  existingUser.isVerified= true;

  existingUser.save();

  res.status(200).json({status: "success",message:"OTP verified successfully"})
 }

 //login api
 const loginUser = async(req,res)=>{
  const {email,password}= req.body;

  if(!email || !password){
    throw new customError(400,"all fields are required")
  }

  const existingUser = await User.findOne({email})

  if(!existingUser){
    throw new customError(404,"user not found")
  }

  const result = await bcrypt.compare(password,existingUser.password)

  if(!result){
    throw new customError(400,"incorrect password")
  }

  //jwt token for cookies and headers

  const data = {id:"_dushdisjd",role: "employee"}
  
  const accessToken = jwt.sign(data,"abc",{expiresIn: "10m"}) ;      //incripting above name
  console.log(accessToken)

  const refreshToken = jwt.sign(data,"def",{expiresIn: "20m"}) ;      //incripting above name
  

  //set refreshtoken  in cookies
  res.cookie("refreshtoken",refreshToken)          //saving token in cookies, cookies data also saved as key value pairs
  
  // setting accesstoken in header (use headers if you wanna handle jwt better)

  res.header("Authorization",accessToken)
  
  successHandler(res,200,"success","login successful")

 }

 const refreshTokenController = async(req,res)=>{
  const {refreshToken}=req.cookies

  if(!refreshToken){
    return res.status(401).json({status:"failed",message:"No refresh Token is Found"})
  }

  const decode = jwt.verify(refreshToken,"def");
  console.log(decode)
  if(!decode){
    return res.status(401).json({status:"failed",message:"Token expired"});
  }

  const accessToken = jwt.sign(decode,"abc")

  res.header("Authorization",accessToken)  
  successHandler(res,200,"success","Access token set successfully")
 }

 //testing api (just for authentication checking)
  const testController = async(req,res)=>{
  console.log(req.user)
  res.send("you are authenticated")
 }


 const getUserData = async(req,res)=>{
 const {userId} = req.params

 if(!userId){
  throw new customError(400,"no userid found")
 }

  const userData = await User.findById(userId)
  successHandler(res,200,"success,", "data Fetched sucessfully",userData)
 }

 // file upload controller

 const fileUploadController = async(req,res)=>{
   const {userId} = req.params

  if(!userId){
    throw new customError(400,"userid not found")
  }

  const existingUser = await User.findById(userId)

  if(!existingUser){
    throw new customError(400,"user not found")
  }

  const fileType = req.file.mimetype.split("/")[1]

  const fileformat =["jpg","png","jpeg"] 

  if(!fileformat.includes(fileType)){
    return existingUser.resume = req.file.path

  existingUser.save()
  return successHandler((res,201,"success,","file uploaded successfully",req.file.path))
    
  }
  
  existingUser.profile = req.file.path
  existingUser.save()
  successHandler(res,201,"success,","file uploaded successfully",req.file.path)

 }
 export {registerUser,verifyUser,loginUser,testController,refreshTokenController,getUserData,fileUploadController}