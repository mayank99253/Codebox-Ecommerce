import { userModel } from "../models/user.model.js";
import { errorHandle } from "../errors/errorHandle.js"
import { generateToken } from "../config/generateToken.js";
import { verificationOtp } from "../emails/verifyOtp.email.js";
import bcrypt from 'bcrypt'
import { ENV } from "../config/env.js";
import jwt from "jsonwebtoken"

export const registerController = async (req, res) => {
  try {
    const { fullname, email, password, contact } = req.body;

    // Check if user already exists
    const existingUser = await userModel.findOne({
      $or: [{ email }, { contact }],
    });

    if (existingUser) return errorHandle(res, 409, "User Already Exists")

    // Create user
    const user = await userModel.create({
      fullname,
      email,
      password,
      contact
    });

    await generateToken(res, { userId: user._id });
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, "Internal Sever Error")
  }
};
export const loginController = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const user = await userModel.findOne({
      $or: [{ email: identifier }, { contact: identifier }]
    }).select("+password");

    if(user.setPassword === false) return errorHandle(res, 400, "You haven't set your password")

    if (!user) return errorHandle(res, 401, "Invalid Creadentials");

    const isMatchPassword = await user.comparePassword(password);
    if (!isMatchPassword) return errorHandle(res, 401, "Invalid Creadentials");

    await generateToken(res, { userId: user._id });

    return res.status(200).json({
      success: true,
      message: "User Logiṇ successfully",
      data: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    })

  } catch (error) {
    console.error(error)
    return errorHandle(res, 500, "Internal Server Error");
  }
}
export const logoutController = async (_, res) => {
  try {
    res.clearCookie("refreshToken");
    res.status(200).json({
      message: 'User Logged Out Successfully'
    })
  } catch (error) {
    console.error(error)
    return errorHandle(res, 500, "Internal Server Error");
  }
}
export const getMeController = async (req, res) => {
  try {
    const user = req.user
    res.status(200).json(user)
  } catch (error) {
    console.error(error)
    return errorHandle(res, 500, "Internal Server Error");
  }
}

export const googleCallback = async (req, res) => {
  try {
    const { name, email } = req.user._json;
    const { id, provider } = req.user;

    if (!name || !email || !id || !provider) return errorHandle(res, 400, "Failed to load details");

    const isUserExist = await userModel.findOne({ googleId: id })
    if (isUserExist) {
      generateToken(res, { userId: isUserExist._id });
      console.log("user", isUserExist)
      return res.redirect('http://localhost:5173/')
    }

    const user = await userModel.create({
      fullname: name,
      email: email,
      googleId: id,
      authProvider: provider
    })

    generateToken(res, { userId: user._id });
    res.redirect('http://localhost:5173/')
  } catch (error) {
    console.error(error)
    return errorHandle(res, 500, "Internal Server Error")
  }
}
//FORGET PASSWORD CONTROLLER

export const verifyEmail = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return errorHandle(res, 400, 'Invalid Credentials');

    const user = await userModel.findOne({ email });
    if (!user) return errorHandle(res, 404, "User Not Found");

    if (email !== user.email) return errorHandle(res, 400, "Invalid Credentials");

    // otp generator logic
    let otp = []
    for (let i = 0; i < 6; i++) {
      otp.push(Math.floor(Math.random() * 10))
    }
    otp = otp.join('');

    user.emailOtp = await bcrypt.hash(otp, 12);
    user.emailOtpExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();

    const forgetPasswordToken = jwt.sign({ userId: user._id, purpose: "forget-password" }, ENV.JWT_SECRET, { expiresIn: "10m" });

    await verificationOtp({
      fullname: user.fullname,
      email: user.email,
      otp
    });

    return res.status(200).json({
      message: "OTP Send Successfully",
      success: true,
      forgetPasswordToken: forgetPasswordToken
    })
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
}

export const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;
    const forgetPasswordToken = req.headers.authorization;
    console.log(forgetPasswordToken)
    if (!otp || !forgetPasswordToken) return errorHandle(res, 400, "Invalid OTP");

    let token;
    if (forgetPasswordToken && forgetPasswordToken.startsWith('Bearer ')) {
      token = forgetPasswordToken.split(' ')[1];
    } else {
      return errorHandle(res, 400, "Invalid Token")
    }
    console.log(token)

    const decoded = await jwt.verify(token, ENV.JWT_SECRET);
    if (!decoded) return errorHandle(res, 401, 'Unauthorized Access');

    if (!decoded.purpose || decoded.purpose !== 'forget-password') return errorHandle(res, 401, 'Unauthorized Access');

    const user = await userModel.findById(decoded.userId);
    if (!user) return errorHandle(res, 404, "User Not Found");

    if (!user.emailOtp || !user.emailOtpExpiry) return errorHandle(res, 404, 'No OTP Found! Please Request New One');

    if (user.emailOtpExpiry < new Date()) {
      user.emailOtp = null;
      user.emailOtpExpiry = null;
      await user.save()
      return errorHandle(res, 400, 'OTP has Expired , Please Request New One');
    }

    const isMatchOtp = bcrypt.compare(otp, user.emailOtp);
    if (!isMatchOtp) return errorHandle(res, 400, "Invalid OTP");

    user.emailOtp = null;
    user.emailOtpExpiry = null;
    await user.save();

    const newForgetPasswordToken = jwt.sign({ userId: user._id, purpose: "reset-password" }, ENV.JWT_SECRET, { expiresIn: "10m" });

    return res.status(200).json({
      message: 'OTP Verification Successfully',
      newForgetPasswordToken: newForgetPasswordToken
    })
  } catch (error) {
    console.error(error);
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return errorHandle(res, 401, 'OTP Expired , Please Request a New One');
    }
    return errorHandle(res, 500, 'Internal Server Error')
  }
}

export const resetPasswordController = async (req, res) => {
  try {
    const { newPassword, confiemPassword } = req.body;
    const resetPasswordToken = req.headers['authorization'];

    let token;
    if (resetPasswordToken && resetPasswordToken.startsWith('Bearer ')) {
      // Split the string by space and take the second part
      token = resetPasswordToken.split(' ')[1];
    } else {
      return errorHandle(res, 400, "Unauthorized Token");
    }
    if (!newPassword || !confiemPassword || !token) return errorHandle(res, 400, "Invalid New Password");

    if (newPassword !== confiemPassword) return errorHandle(res, 400, "Password Does Not Match");

    const decoded = await jwt.verify(token, ENV.JWT_SECRET);
    if (!decoded) return errorHandle(res, 401, "Unauthorized Token");
    if (!decoded.purpose || decoded.purpose !== "reset-password") return errorHandle(res, 400, "Invalid token purpose");

    const user = await userModel.findById(decoded.userId);

    if (!user) return errorHandle(res, 404, "User not found");

    user.password = newPassword;
    user.emailOtp = null;
    user.emailOtpExpiry = null;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.error(error);
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return errorHandle(res, 401, "Unauthorized Token");
    }
    return errorHandle(res, 500, "Internal Server Error");
  }
}

