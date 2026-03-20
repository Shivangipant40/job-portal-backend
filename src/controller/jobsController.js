import { customError } from "../Utils/ErrorClass.js"
import { User } from "../models/userModel.js"
import { Jobs } from "../models/jobSchema.js"
import { userRoutes } from "../routes/user.Routes.js"

const postJobController = async(req,res)=>{
   const {jobTitle,companyName,jobDescription,location,employmentType,experienceRequired,salary,skillsRequired,openings,applicationDeadline} = req.body
   console.log(req.body)

   const{userId} = req.params
   console.log(req.params)
   console.log("User ID:", userId)

   if(!jobTitle || !companyName || !jobDescription|| !location || !employmentType || !experienceRequired || !salary || !skillsRequired || !openings || !applicationDeadline){
      throw new customError(400,"all fields are required")
   }
  //getiing current user  id  so that we know which user created job
   const user =await User.findById(userId)
   if(!user){
      throw new customError(400,"User id not found")
   }

   const job = await Jobs.create({
   jobTitle,
   companyName,
   jobDescription,
   location,
   employmentType,
   experienceRequired,
   salary,
   skillsRequired,
   openings,
   })


   //adding job id in the user
   
  user.createdJobs.push(job._id)
  user.save()

    job.postedBy =userId;

   job.save()

   res.status(201).json({status: "success", message: " job created sucessfully"})

}

export {postJobController}

