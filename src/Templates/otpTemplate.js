 export const otpTemplate = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verification Code</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7ff; color: #333;">

  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
    
    <tr>
      <td style="padding: 40px 20px; text-align: center; background-color: #4A90E2;">
        <h1 style="margin: 0; color: #ffffff; font-size: 24px; letter-spacing: 1px;">Verify Your Email</h1>
      </td>
    </tr>

    <tr>
      <td style="padding: 40px 30px;">
        <p style="font-size: 16px; line-height: 1.6; margin: 0 0 20px;">Hello,</p>
        <p style="font-size: 16px; line-height: 1.6; margin: 0 0 30px;">
          Thank you for choosing our platform. Use the following One-Time Password (OTP) to complete your verification process. This code is valid for <strong>10 minutes</strong>.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <span style="display: inline-block; padding: 15px 30px; font-size: 32px; font-weight: bold; color: #4A90E2; background-color: #f0f7ff; border: 2px dashed #4A90E2; border-radius: 4px; letter-spacing: 5px;">
            {otp}
          </span>
        </div>

        <p style="font-size: 14px; color: #666; line-height: 1.6; margin: 30px 0 0;">
          If you didn't request this code, you can safely ignore this email. Someone might have typed your email address by mistake.
        </p>
      </td>
    </tr>

    <tr>
      <td style="padding: 20px; text-align: center; background-color: #f9fafb; color: #999; font-size: 12px;">
        <p style="margin: 0 0 5px;">&copy; 2026 Your Brand Name. All rights reserved.</p>
        <p style="margin: 0;">Dehradun, Uttarakhand, India</p>
      </td>
    </tr>

  </table>

</body>
</html>`