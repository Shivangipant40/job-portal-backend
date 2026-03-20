import express from "express";
import asyncHandler from "../middleware/asyncHandler.js"
import { roleCheck } from "../middleware/roleCheck.js";
import authCheck from "../middleware/authCheck.js"
import { postJobController } from "../controller/jobsController.js";

const jobRoutes = express.Router()

jobRoutes.post("/post/:userId",asyncHandler(postJobController))

export default jobRoutes;