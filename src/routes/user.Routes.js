import express from "express";
import {registerUser,verifyUser,loginUser,testController,refreshTokenController,getUserData,fileUploadController} from "../controller/userController.js"
import asyncHandler from "../middleware/asyncHandler.js"
import { roleCheck } from "../middleware/roleCheck.js";
import authCheck from "../middleware/authCheck.js"
import { upload } from "../Services/storage.js";

const userRoutes = express.Router()

//roleCheck("employee","admin")
userRoutes.post("/register",asyncHandler(registerUser))
userRoutes.post("/verify-user",asyncHandler(verifyUser))
userRoutes.post("/login",asyncHandler(loginUser))
userRoutes.get("/test",authCheck,asyncHandler(testController));
userRoutes.post("/refreshToken",asyncHandler(refreshTokenController));
userRoutes.get("/get-data/:userId",asyncHandler(getUserData))
userRoutes.post("/upload/:userId",upload.single("file"),asyncHandler(fileUploadController))
export {userRoutes}