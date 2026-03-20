import express from "express";
import asyncHandler from "../middleware/asyncHandler.js"
import { roleCheck } from "../middleware/roleCheck.js";
import authCheck from "../middleware/authCheck.js"

const employeeRoutes = express.Router()

employeeRoutes.get("/appliedJobs",authCheck,roleCheck("admin","employee"),asyncHandler(getAppliedJobs))