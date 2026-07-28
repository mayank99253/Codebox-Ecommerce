import { validationResult } from "express-validator";
export const validationError = async (req ,res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        res.status(400).json({
            success :false,
            message : "Validation Failed",
            error : errors.array()
        })
    } 
    next()
}