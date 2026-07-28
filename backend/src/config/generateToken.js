import jwt from "jsonwebtoken"
import { ENV } from "./env.js"

export const generateToken = (res, { userId }) => {
    const refreshToken = jwt.sign({ userId }, ENV.JWT_SECRET, { expiresIn: "7d" });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
}