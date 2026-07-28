import { userModel } from "../models/user.model.js";
import { errorHandle } from "../errors/errorHandle.js"
import { generateToken } from "../config/generateToken.js";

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
    }).select("+password")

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

    const isUserExist = await userModel.findOne({ googleId :id })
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
    console.log("user", user)
    console.log(name, email, id, provider)
    res.redirect('http://localhost:5173/')
  } catch (error) {
    console.error(error)
    return errorHandle(res, 500, "Internal Server Error")
  }
}