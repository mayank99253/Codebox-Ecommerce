import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { changePassword, setPassword, updateProfile } from "../service/profile.api.js";
import { setError, setPasswordLoading, setProfileLoading } from "../state/profile.state.js";

export const useProfle = () => {

    const dispatch = useDispatch();

    const handleSetPassword = async (newPassword, confiemPassword) => {
        try {
            dispatch(setError(null))
            dispatch(setPasswordLoading(true))
            const data = await setPassword(newPassword, confiemPassword);
            toast.success(data.message);
            return data
        } catch (error) {
            toast.error(error.message || "Failed To Send Email")
            dispatch(setError(error.message))
        } finally {
            dispatch(setPasswordLoading(false))
        }
    }
    const handleChangePassword = async (oldPassword, newPassword, confiemPassword) => {
        try {
            dispatch(setError(null));
            dispatch(setPasswordLoading(true));
            const data = await changePassword(oldPassword, newPassword, confiemPassword);
            toast.success(data.message);
            return data;
        } catch (error) {
            toast.error(error.message || "Failed To Change Password");
            dispatch(setError(error.message));
        } finally {
            dispatch(setPasswordLoading(false));
        }
    };

    const handleUpdateProfile = async (fullname, email) => {
        try {
            dispatch(setError(null));
            dispatch(setProfileLoading(true));
            const data = await updateProfile(fullname, email);
            toast.success(data.message);
            return data;
        } catch (error) {
            toast.error(error.message || "Failed To Update Profile");
            dispatch(setError(error.message));
        } finally {
            dispatch(setProfileLoading(false));
        }
    };

    return {
        handleSetPassword , handleChangePassword , handleUpdateProfile
    }
}