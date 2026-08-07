import { errorHandle } from "../errors/errorHandle.js";
import { userModel } from "../models/user.model.js";
import bcrypt from 'bcrypt'

export const setPassword = async (req, res) => {
  try {
    const user = req.user;
    const { newPassword, confiemPassword } = req.body;

    if (user.setPassword) return errorHandle(res, 400, "Password Already Set");

    if(newPassword.length < 6) return errorHandle(res, 400, "Password Must be Atleast 6 charecters");

    if (!newPassword || !confiemPassword) return errorHandle(res, 400, 'All Fields Are Required');

    if (newPassword !== confiemPassword) return errorHandle(res, 400, "Password Should Matche");

    user.password = newPassword
    await user.save();

    return res.status(200).json({
      message: "Password Successfully Added"
    })


  } catch (error) {
    return errorHandle(res, 500, 'Internal Server Error');
  }
}

export const changePassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const { oldPassword, newPassword, confiemPassword } = req.body;

    if (!oldPassword || !newPassword || !confiemPassword) {
      return errorHandle(res, 400, 'All fields are required');
    }

    if (newPassword !== confiemPassword) {
      return errorHandle(res, 400, 'New password and confirm password do not match');
    }

    if (newPassword.length < 6) {
      return errorHandle(res, 400, 'Password must be at least 6 characters');
    }

    // password field excluded by default in schema, so select it explicitly
    const user = await userModel.findById(userId).select('+password');

    if (!user) {
      return errorHandle(res, 404, 'User not found');
    }

    if (!user.password) {
      return errorHandle(res, 400, 'This account has no password set. Use "Set Password" instead');
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return errorHandle(res, 401, 'Old password is incorrect');
    }

    const isSameAsOld = await bcrypt.compare(newPassword, user.password);
    if (isSameAsOld) {
      return errorHandle(res, 400, 'New password must be different from old password');
    }

    user.password = newPassword; // pre-save hook will hash this
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { fullname, email } = req.body;

    if (!fullname && !email) {
      return errorHandle(res, 400, 'Provide at least name or email to update');
    }

    const updateData = {};

    if (fullname) {
      updateData.fullname = fullname.trim();
    }

    if (email) {
      const normalizedEmail = email.trim().toLowerCase();

      const existingUser = await userModel.findOne({
        email: normalizedEmail,
        _id: { $ne: userId },
      });

      if (existingUser) {
        return errorHandle(res, 409, 'Email already in use');
      }

      updateData.email = normalizedEmail;
      updateData.emailVerified = false; // re-verify if email changes
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return errorHandle(res, 404, 'User not found');
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
};