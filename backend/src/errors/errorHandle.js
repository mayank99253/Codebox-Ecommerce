export const errorHandle = (res, statusCode , message)=>{
    res.status(statusCode).json({
        message
    })
}