import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
 
  // Job basic info
  jobTitle: {
    type: String,
    required: true,
    trim: true
  },

  companyName: {
    type: String,
    required: true
  },

  jobDescription: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  // Job details
  employmentType: {
    type: String,
    enum: ["Full-time", "Part-time", "Internship", "Contract", "Remote"],
    default: "Full-time"
  },

  experienceRequired: {
    type: Number, // years
    default: 0
  },

  salary: {
    type: Number
  },

  skillsRequired: {
    type: [String]
  },

  openings: {
    type: Number
  },

  // Application info
  applicationDeadline: {
    type: Date
  }

}, { timestamps: true });

export const Jobs = mongoose.model("Job",jobSchema)