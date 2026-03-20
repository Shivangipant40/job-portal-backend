import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbconnect } from "./Database/dbconnect.js";
import { userRoutes } from "./routes/user.Routes.js";
import cookieParser from "cookie-parser";
import jobRoutes from "./routes/job.Routes.js"
import { upload } from "./Services/storage.js";

dotenv.config();

const App = express();
const PORT = process.env.PORT||3003


// 1. Global Middleware (Always at the top)

App.use(cors({
    origin: "http://localhost:5173",
    credentials:true

}),
)

//headers config

App.use((req,res,next)=>{
     res.setHeader("Access-Control-Allow-Origin","http://localhost:5173")
     res.setHeader("Access-Control-Allow-Methods","GET,PUT,POST,DELETE")
     res.setHeader("Access-Control-Allow-Headers","Content-Type,Authorization")   
     res.setHeader("Access-Control-Expose-Headers","Authorization") 
    next();
 })

//cookie parser
App.use(cookieParser())

// json parsing
App.use(express.json());

// 2. Database Connection
 dbconnect();

 App.get("/", (req, res)=> {
    res.send("Server is running")
 })

// 3.  Specific Routes
//route for user
App.use("/api/user",userRoutes)

//routes for job posting

App.use("/api/jobs",jobRoutes)


//route for uploading files

// App.use("/api/upload",userRoutes
    // upload.single("file"),async(req,res)=>{

    // console.log(req.file)

    // res.send("file uploaded successfully")
// )}

// 4. Global Error Handler (MUST be at the very bottom)
App.use((err,req,res,next)=>{
    console.log(err)  //log error for debugging
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status:"error",
        message:err.message || "internal server error",
    })
});

// 5. start server
App.listen(3000,()=>{
    console.log(`Server is running on PORT:3000`)
})


