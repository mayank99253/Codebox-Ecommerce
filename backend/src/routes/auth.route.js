import express from "express"
import {  getMeController, googleCallback, loginController, logoutController, registerController, resetPasswordController, verifyEmail, verifyOtp } from "../controllers/auth.controller.js"
import { validationError } from "../errors/validationError.js"
import { loginValidator, registerValidator } from "../validators/auth.validator.js"
import { protectedRoute } from "../middlewares/auth.middleware.js"
import passport from "passport"

export const authRouter = express.Router()

authRouter.post('/register', registerValidator, validationError, registerController);
authRouter.post('/login', loginValidator, validationError, loginController);
authRouter.post('/logout', logoutController);
authRouter.get('/get-user', protectedRoute, getMeController);

authRouter.get('/google', passport.authenticate("google", { scope: ['profile', 'email'] }));
authRouter.get('/google/callback',
     passport.authenticate("google", { session: false, failureRedirect: "http://localhost:5173/login" }),
     googleCallback);
     

authRouter.get('/facebook',
     passport.authenticate('facebook' ,  { scope: ['user_friends', 'manage_pages'], session: false }));

authRouter.get('/facebook/callback',
     passport.authenticate('facebook', { session : false , failureRedirect: 'http://localhost:5173/login' }),
     function (req, res) {
          console.log(req.user)
          res.redirect('http://localhost:5173/');
     });

authRouter.post('/verify-email', verifyEmail);
authRouter.post('/verify-otp', verifyOtp);
authRouter.post('/reset-password', resetPasswordController);