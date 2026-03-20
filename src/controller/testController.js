import { customError } from "../../Utils/ErrorClass.js";

export const testController = async(req,res,next) =>{
const val = true;
if(val){
    res.send("good response");
}else{
    throw new customError(400,"All fiels are required")
};
}