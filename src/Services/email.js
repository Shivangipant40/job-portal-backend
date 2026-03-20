import nodemailer from "nodemailer"
import { otpTemplate } from "../Templates/otpTemplate.js";

// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // Use true for port 465, false for port 587
  auth: {
    user: "shivangipant07@gmail.com",
    pass: "fjmb xmpy hpoj gxzp",
  },
});

// Send an email using async/await
// (async () => {
//   const info = await transporter.sendMail({
//     from: "Jobportal",
//     to: "shivangi.202104193@tulas.edu.in",
//     subject: "OTP Verification",
//     html: otpTemplate, // HTML version of the message
//   });

export const sendEmail = async(receiver,subject,template)=>{
  const info = await transporter.sendMail({
     from: `"CarrerNest"  <shivangi.jobportal@gmail.com>`,
     to: receiver,
     subject: subject,
     html: template,          
});

  console.log("Message sent:", info.messageId);
}