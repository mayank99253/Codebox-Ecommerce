import { errorHandle } from "../errors/errorHandle.js"
import { sendEmail } from "../services/email.service.js";

export const sendEmailToBecomeSeller = async ({ fullname, email, otp }) => {
    try {
        const subject = `${otp} is your CodeBox Seller Verification Code`;
        
        // Plain text fallback
        const text = `Hi ${fullname},\n\nThank you for applying to become a seller on CodeBox!\n\nYour One-Time Password (OTP) for seller verification is: ${otp}\n\nThis code is valid for 10 minutes. Please do not share this code with anyone.\n\nHappy selling,\nThe CodeBox Team`;

        // Modern, stylish HTML email template
        const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CodeBox Seller Verification</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0f172a; padding: 40px 10px;">
            <tr>
                <td align="center">
                    <!-- Main Container -->
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 520px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.04);">
                        
                        <!-- Header / Logo -->
                        <tr>
                            <td style="background-color: #1e293b; padding: 36px 32px; text-align: center; border-bottom: 3px solid #6366f1;">
                                <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">
                                    &lt;<span style="color: #6366f1;">CodeBox</span> /&gt;
                                </h1>
                                <p style="color: #94a3b8; font-size: 13px; font-weight: 500; margin: 6px 0 0 0; text-transform: uppercase; letter-spacing: 1.5px;">
                                    Seller Onboarding
                                </p>
                            </td>
                        </tr>

                        <!-- Body Content -->
                        <tr>
                            <td style="padding: 40px 32px; background-color: #ffffff;">
                                <h2 style="color: #0f172a; font-size: 20px; font-weight: 700; margin: 0 0 12px 0; text-align: center;">
                                    Verify Your Seller Account 
                                </h2>
                                <p style="color: #475569; font-size: 15px; line-height: 1.6; margin: 0 0 28px 0; text-align: center;">
                                    Hi <strong>${fullname}</strong>, welcome! Use the One-Time Password (OTP) below to verify your email address and activate your CodeBox seller profile.
                                </p>

                                <!-- Highlighting OTP Box -->
                                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 28px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #eef2ff 0%, #f1f5f9 100%); border: 2px dashed #6366f1; border-radius: 12px; padding: 24px; text-align: center; display: inline-block; min-width: 240px;">
                                                <span style="display: block; font-size: 12px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">
                                                    Verification Code
                                                </span>
                                                <span style="font-family: 'Courier New', Courier, monospace; font-size: 38px; font-weight: 800; color: #0f172a; letter-spacing: 10px; line-height: 1; padding-left: 10px;">
                                                    ${otp}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                                <!-- Expiry & Security Badge -->
                                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fffbebfd; border-radius: 8px; border: 1px solid #fef3c7; margin-bottom: 28px;">
                                    <tr>
                                        <td style="padding: 14px 16px; text-align: center;">
                                            <p style="color: #b45309; font-size: 13px; margin: 0; font-weight: 500;">
                                                 This code will expire in <strong>10 minutes</strong>.<br/>
                                                 Never share this code with anyone.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <p style="color: #64748b; font-size: 14px; line-height: 1.5; margin: 0; text-align: center;">
                                    If you didn't initiate this request to become a seller on CodeBox, you can safely ignore this email.
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td style="background-color: #f8fafc; padding: 24px 32px; border-top: 1px solid #e2e8f0; text-align: center;">
                                <p style="color: #94a3b8; font-size: 12px; margin: 0 0 8px 0;">
                                    © ${new Date().getFullYear()} CodeBox Marketplace, Inc. All rights reserved.
                                </p>
                                <p style="color: #94a3b8; font-size: 12px; margin: 0;">
                                    <a href="https://yourdomain.com/privacy" style="color: #6366f1; text-decoration: none; font-weight: 500;">Privacy Policy</a> • <a href="https://yourdomain.com/terms" style="color: #6366f1; text-decoration: none; font-weight: 500;">Terms of Service</a>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;

        // Trigger email send
        await sendEmail({
            to: email,
            subject: subject,
            text: text,
            html: html
        });
    } catch (error) {
        return errorHandle(res, 500, "Failed To Send Email");
    }
};