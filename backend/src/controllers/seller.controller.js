export const becomeSeller = async (req, res) => {
    try {
        const userId = req.user._id;
        const role = req.user.role
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500 ,"Internal Server Error")
    }
}