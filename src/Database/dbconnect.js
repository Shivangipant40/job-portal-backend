import mongoose from "mongoose";

 export const dbconnect = async()=>{
    try{
       await mongoose.connect(process.env.DB_URL);
        console.log("database connected")
    }
    catch(error){
      console.log(error.message)
    }
}