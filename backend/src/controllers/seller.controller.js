import { ENV } from "../config/env.js";
import { sendEmailToBecomeSeller } from "../emails/becomeSeller.email.js";
import { errorHandle } from "../errors/errorHandle.js";
import { sellerModel } from "../models/seller.model.js";
import { userModel } from "../models/user.model.js";
import { firebaseAuth } from "../config/firebase.config.js"
import bcrypt from "bcrypt"
import { uploadFiles } from "../services/imagekit.service.js";

export const sendEmailOtp = async (req, res) => {
    try {
        const user = req.user;
        const role = req.user.role;
        const { email } = req.body;

        if (!email) return errorHandle(res, 400, "Please enter the Email")

        if (email !== req.user.email) return errorHandle(res, 401, "Invalid Email");

        if (role === "seller") return errorHandle(res, 500, "Already Seller");

        //generate otp
        let otp = []
        for (let i = 0; i < 6; i++) {
            let digit = Math.floor(Math.random() * 10);
            otp.push(digit)
        }
        otp = otp.join('');

        // send opt on the user email
         await sendEmailToBecomeSeller({
            fullname: user.fullname,
            email: user.email,
            otp : otp
        });

        const hashOtp = await bcrypt.hash(otp, 12)
        user.emailOtp = hashOtp
        user.emailOtpExpiry = Date.now() + 10 * 60 * 1000; // 10 min
        await user.save();

        return res.status(200).json({
            message: "Opt Send on your Email",
        })
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, "Internal Server Error")
    }
}

export const verifyEmail = async (req, res) => {
    try {
        const { otp } = req.body;
        if (!otp || otp.length < 6) return errorHandle(res, 400, "Invalid OTP");

        const user = req.user;

        if (!user.emailOtp || !user.emailOtpExpiry) return errorHandle(res, 400, "OTP Not Requested");

        if(user.emailVerified === true) return errorHandle(res , 400 ,"Seller Already Verified")

        if (Date.now() > user.emailOtpExpiry) {
            user.emailOtp = null;
            user.emailOtpExpiry = null;
            await user.save();
            return errorHandle(res, 400, "OTP expired");
        }

        const isMatchOTP = await bcrypt.compare(otp , req.user.emailOtp);
        if (!isMatchOTP) return errorHandle(res, 400, "Invalid OTP")

        user.emailOtp = null;
        user.emailOtpExpiry = null;
        user.emailVerified = true
        user.role = 'seller'
        await user.save();

        return res.status(200).json({
            message: "Email Verified Successfully",
            verifiedUser : {
                role: user.role,
                verified: user.emailVerified
            }
        })

    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, "Internal Server Error")
    }
}

export const becomeSeller = async (req, res) => {
    try {
        const userId = req.user._id;
        const {description , brandName} = req.body;
       const profileImageFile = req.files?.profileImageBuffer?.[0];
        const bannerImageFile = req.files?.bannerImageBuffer?.[0];

        if(!description || !brandName || !profileImageFile || !bannerImageFile) return errorHandle(res ,400 , "All fields are required");

        const profileImage = await uploadFiles({fileBuffer:profileImageFile.buffer ,fileName : 'profileImage' ,folderName : "profle"}); 
        const bannerImage = await uploadFiles({fileBuffer:bannerImageFile.buffer,fileName : 'bannerImage' ,folderName : "banner"}); 

        if(!req.user.emailVerified || !req.user.role ==="seller") return errorHandle(res , 401 ,"Unauthorized Access");

        const sellerExist = await sellerModel.findOne({
            seller :userId
        });
        if(sellerExist) return errorHandle(res , 401 , "Alreay Seller");

        const seller = await sellerModel.create({
            seller : userId,
            brandName: brandName.trim(),
            description: description.trim(),
            profileImage : profileImage.url,
            bannerImage: bannerImage.url
        });

        return res.status(200).json({
            message : "Congratulations !! You Are Seller Now",
            seller : {
                brandName,
                description,
                profileImage,
                bannerImage
            }
        })

    } catch (error) {
        console.error(error)
        return errorHandle(res ,500 ,"Internal Server Error")
    }
}
// export const verifyPhoneController = async (req, res) => {
//     try {
//         const { idToken } = req.body;

//         const decoded = await firebaseAuth.verifyIdToken(idToken);
//         const phoneNumber = decoded.phone_number;

//         if (!phoneNumber) return errorHandle(res, 400, "Phone verification failed");

//         // apna user update karo
//         const user = await userModel.findByIdAndUpdate(
//             req.user._id,
//             { contact: phoneNumber, phoneVerified: true },
//             { new: true }
//         );

//         return res.status(200).json({ message: "Phone Verified", data: user });
//     } catch (error) {
//         console.error(error);
//         return errorHandle(res, 500, "Internal Server Error");
//     }
// };