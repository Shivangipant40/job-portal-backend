import jwt from "jsonwebtoken"

const authCheck = (req,res,next)=>{

  console.log("AuthCheck Middleware")
    try{
        //extracting token from cookies
      // const {token} = req.cookies;
      // console.log(token)

      //extracting token form header
      const token = req.headers.authorization.split(" ")[1];
      console.log("Extracted Token:", token);
       
      if(!token){
        return res.status(401).json({status: "failed",message: "no token found"})
      }

      const data = jwt.verify(token,"abc")

      if(!data){
        return res.status(401).json({status: "failed",message: "invalid token"})
      }

      req.user = data;
      next()

    }catch(error){
     console.log(error.message)
     res.status(401).json({status: "failed",message: error.message})

    }
}

export default authCheck;