 export const roleCheck = (...roles)=>{
    console.log(roles)
    return (req,res,next)=>{
        if(!req.user.role){
            return res.status(401).json({status:"failed",message:"no role found"})
        }
        if(!roles.includes(req.user.role)){
            return res.status(401).json({status:"failed",message:"Not authorized"})
        }

        next();
    }
}