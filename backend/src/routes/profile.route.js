import express from "express"
import { protectedRoute } from "../middlewares/auth.middleware.js"
import { changePassword, setPassword, updateProfile } from "../controllers/profile.controller.js"

export const profileRouter = express.Router()

profileRouter.use(protectedRoute)

profileRouter.post('/set-password' , setPassword)
profileRouter.post('/change-password' , changePassword)
profileRouter.post('/update-profile', updateProfile)